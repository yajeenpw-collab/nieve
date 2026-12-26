/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {
  InteractiveExerciseQuestion,
  PolynomialExerciseInfo,
} from './cgbseClass10MathPolynomialsData';

export const LINEAR_EQ_CHAPTER_ID = 'cgbse-g10-math-c2';

export const LINEAR_EQ_STORAGE_KEY_PREFIX = 'nieve_cgbse_g10_math_linear_eq_questions_';

export const LINEAR_EQ_EXERCISES: PolynomialExerciseInfo[] = [
  {
    id: 'cgbse-g10-math-c2-ex1',
    exerciseNumber: 1,
    title: 'Exercise 1',
    description: 'Forming pairs of linear equations and solving graphically.',
  },
  {
    id: 'cgbse-g10-math-c2-ex2',
    exerciseNumber: 2,
    title: 'Exercise 2',
    description: 'Algebraic methods of solving linear equations and word problems.',
  },
  {
    id: 'cgbse-g10-math-c2-ex3',
    exerciseNumber: 3,
    title: 'Exercise 3',
    description: 'Conditions for solvability: unique, infinite, and no solution.',
  },
];

/**
 * Verified CGBSE Class 10 Mathematics Chapter 2 Exercise 1 Textbook Questions (9 questions)
 * Topic: Forming Linear Equations & Graphical Solutions
 */
export const VERIFIED_LINEAR_EQ_EX1_QUESTIONS: InteractiveExerciseQuestion[] = [
  // Q1(i)
  {
    id: 'cgbse-g10-math-c2-ex1-q1-1',
    exerciseId: 'cgbse-g10-math-c2-ex1',
    batchNumber: 1,
    questionNumber: 1,
    shortLabel: '1(i)',
    questionType: 'dual-input',
    questionText:
      'A school cricket coach bought 3 bats and 6 balls for ₹3,900. From the same shop, the coach bought 1 bat and 2 balls for ₹1,300. Write this situation as a pair of linear equations (let cost of 1 bat = ₹x and 1 ball = ₹y).',
    givenItems: [
      { label: 'Cost of 1 bat', value: '₹x', tone: 'blue' },
      { label: 'Cost of 1 ball', value: '₹y', tone: 'indigo' },
    ],
    fieldA: {
      label: 'Equation 1',
      placeholder: 'Enter first equation',
      expected: '3x + 6y = 3900',
      mode: 'equation',
    },
    fieldB: {
      label: 'Equation 2',
      placeholder: 'Enter second equation',
      expected: 'x + 2y = 1300',
      mode: 'equation',
    },
    formulaHeading: 'Forming Linear Equations',
    solutionWorking: [
      'Let the cost of 1 bat = ₹x and the cost of 1 ball = ₹y.',
      '',
      'Condition 1: 3 bats and 6 balls cost ₹3,900',
      '⇒ 3x + 6y = 3900',
      '',
      'Condition 2: 1 bat and 2 balls cost ₹1,300',
      '⇒ x + 2y = 1300',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: 'Cost of 1 bat = ₹x, 1 ball = ₹y' },
      { stepNumber: 2, calculation: 'Condition 1: 3x + 6y = 3900' },
      { stepNumber: 3, calculation: 'Condition 2: x + 2y = 1300' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q1(ii)
  {
    id: 'cgbse-g10-math-c2-ex1-q1-2',
    exerciseId: 'cgbse-g10-math-c2-ex1',
    batchNumber: 1,
    questionNumber: 2,
    shortLabel: '1(ii)',
    questionType: 'dual-input',
    questionText:
      'The sum of two numbers is 16 and their difference is 8. Write this as a pair of linear equations (let the two numbers be x and y, where x > y).',
    givenItems: [
      { label: 'Larger number', value: 'x', tone: 'blue' },
      { label: 'Smaller number', value: 'y', tone: 'indigo' },
    ],
    fieldA: {
      label: 'Equation 1',
      placeholder: 'Enter first equation',
      expected: 'x + y = 16',
      mode: 'equation',
    },
    fieldB: {
      label: 'Equation 2',
      placeholder: 'Enter second equation',
      expected: 'x - y = 8',
      mode: 'equation',
    },
    formulaHeading: 'Forming Linear Equations',
    solutionWorking: [
      'Let the two numbers be x and y (with x > y).',
      '',
      'Sum of the numbers is 16:',
      '⇒ x + y = 16',
      '',
      'Difference of the numbers is 8:',
      '⇒ x − y = 8',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: 'Let the numbers be x and y (x > y)' },
      { stepNumber: 2, calculation: 'Sum: x + y = 16' },
      { stepNumber: 3, calculation: 'Difference: x − y = 8' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q1(iii)
  {
    id: 'cgbse-g10-math-c2-ex1-q1-3',
    exerciseId: 'cgbse-g10-math-c2-ex1',
    batchNumber: 1,
    questionNumber: 3,
    shortLabel: '1(iii)',
    questionType: 'dual-input',
    questionText:
      'At a fruit shop, the cost of 2 kg apples and 1 kg grapes was ₹160. At the same shop, the cost of 4 kg apples and 2 kg grapes was ₹300. Write this as a pair of linear equations (let 1 kg apples = ₹x and 1 kg grapes = ₹y).',
    givenItems: [
      { label: '1 kg apples', value: '₹x', tone: 'blue' },
      { label: '1 kg grapes', value: '₹y', tone: 'indigo' },
    ],
    fieldA: {
      label: 'Equation 1',
      placeholder: 'Enter first equation',
      expected: '2x + y = 160',
      mode: 'equation',
    },
    fieldB: {
      label: 'Equation 2',
      placeholder: 'Enter second equation',
      expected: '4x + 2y = 300',
      mode: 'equation',
    },
    formulaHeading: 'Forming Linear Equations',
    solutionWorking: [
      'Let the cost of 1 kg apples = ₹x and 1 kg grapes = ₹y.',
      '',
      'Condition 1: 2 kg apples and 1 kg grapes cost ₹160',
      '⇒ 2x + y = 160',
      '',
      'Condition 2: 4 kg apples and 2 kg grapes cost ₹300',
      '⇒ 4x + 2y = 300',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: '1 kg apples = ₹x, 1 kg grapes = ₹y' },
      { stepNumber: 2, calculation: 'Condition 1: 2x + y = 160' },
      { stepNumber: 3, calculation: 'Condition 2: 4x + 2y = 300' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q1(iv)
  {
    id: 'cgbse-g10-math-c2-ex1-q1-4',
    exerciseId: 'cgbse-g10-math-c2-ex1',
    batchNumber: 2,
    questionNumber: 4,
    shortLabel: '1(iv)',
    questionType: 'mcq',
    questionText:
      "Naresh told his daughter: '7 years ago my age was 7 times your age, and 3 years from now my age will be 3 times your age.' If Naresh's present age is x years and his daughter's present age is y years, which pair of linear equations represents this situation?",
    options: [
      { id: 'opt-a', label: 'A', text: 'x − 7y = −42 and x − 3y = 6' },
      { id: 'opt-b', label: 'B', text: 'x − 7y = 42 and x − 3y = −6' },
      { id: 'opt-c', label: 'C', text: 'x + 7y = −42 and x + 3y = 6' },
      { id: 'opt-d', label: 'D', text: '7x − y = −42 and 3x − y = 6' },
    ],
    correctOptionId: 'opt-a',
    explanation:
      '7 years ago: x − 7 = 7(y − 7) ⇒ x − 7 = 7y − 49 ⇒ x − 7y = −42. 3 years later: x + 3 = 3(y + 3) ⇒ x + 3 = 3y + 9 ⇒ x − 3y = 6.',
    steps: [
      { stepNumber: 1, calculation: '7 years ago: x − 7 = 7(y − 7)' },
      { stepNumber: 2, calculation: 'x − 7 = 7y − 49 ⇒ x − 7y = −42' },
      { stepNumber: 3, calculation: '3 years later: x + 3 = 3(y + 3)' },
      { stepNumber: 4, calculation: 'x + 3 = 3y + 9 ⇒ x − 3y = 6' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q1(v)
  {
    id: 'cgbse-g10-math-c2-ex1-q1-5',
    exerciseId: 'cgbse-g10-math-c2-ex1',
    batchNumber: 2,
    questionNumber: 5,
    shortLabel: '1(v)',
    questionType: 'dual-input',
    questionText:
      'A person travels a total distance of 90 km from home to office using a train and a taxi. The distance travelled by taxi is twice the distance travelled by train. Write the pair of linear equations (let distance by train = x km and by taxi = y km).',
    givenItems: [
      { label: 'Distance by train', value: 'x km', tone: 'blue' },
      { label: 'Distance by taxi', value: 'y km', tone: 'indigo' },
    ],
    fieldA: {
      label: 'Equation 1',
      placeholder: 'Enter first equation',
      expected: 'x + y = 90',
      mode: 'equation',
    },
    fieldB: {
      label: 'Equation 2',
      placeholder: 'Enter second equation',
      expected: 'y = 2x',
      mode: 'equation',
    },
    formulaHeading: 'Forming Linear Equations',
    solutionWorking: [
      'Let distance travelled by train = x km and by taxi = y km.',
      '',
      'Total distance is 90 km:',
      '⇒ x + y = 90',
      '',
      'Taxi distance is twice train distance:',
      '⇒ y = 2x  (or 2x − y = 0)',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: 'Total distance: x + y = 90' },
      { stepNumber: 2, calculation: 'Taxi distance is twice train distance: y = 2x' },
      { stepNumber: 3, calculation: 'Standard form: 2x − y = 0 (equivalent to y = 2x)' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q2(a)
  {
    id: 'cgbse-g10-math-c2-ex1-q2-1',
    exerciseId: 'cgbse-g10-math-c2-ex1',
    batchNumber: 2,
    questionNumber: 6,
    shortLabel: '2(a)',
    questionType: 'dual-input',
    questionText:
      'Look at the graph of the equations 3x + 2y − 12 = 0 and x − y + 1 = 0. Find the unique solution values of x and y.',
    graphData: {
      title: 'Intersecting Lines (Unique Solution)',
      xRange: [-3, 6],
      yRange: [-2, 8],
      lines: [
        {
          id: 'l1',
          label: '3x + 2y − 12 = 0',
          color: 'blue',
          points: [
            { x: 0, y: 6 },
            { x: 2, y: 3 },
            { x: 4, y: 0 },
          ],
        },
        {
          id: 'l2',
          label: 'x − y + 1 = 0',
          color: 'indigo',
          points: [
            { x: -1, y: 0 },
            { x: 0, y: 1 },
            { x: 2, y: 3 },
          ],
        },
      ],
      intersection: { x: 2, y: 3 },
    },
    givenItems: [
      { label: 'Equation 1', value: '3x + 2y − 12 = 0', tone: 'blue' },
      { label: 'Equation 2', value: 'x − y + 1 = 0', tone: 'indigo' },
    ],
    fieldA: {
      label: 'Value of x',
      placeholder: 'Enter x',
      expected: '2',
      mode: 'numeric',
    },
    fieldB: {
      label: 'Value of y',
      placeholder: 'Enter y',
      expected: '3',
      mode: 'numeric',
    },
    formulaHeading: 'Graphical Solution',
    solutionWorking: [
      'Line 1 (3x + 2y − 12 = 0) passes through (0, 6), (2, 3), and (4, 0).',
      'Line 2 (x − y + 1 = 0) passes through (−1, 0), (0, 1), and (2, 3).',
      '',
      'Both lines intersect at the single point (2, 3).',
      'Unique solution: x = 2, y = 3',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: 'Line 1 points: (0, 6), (2, 3), (4, 0)' },
      { stepNumber: 2, calculation: 'Line 2 points: (−1, 0), (0, 1), (2, 3)' },
      { stepNumber: 3, calculation: 'Intersection point: (2, 3)' },
      { stepNumber: 4, calculation: 'Unique solution: x = 2 and y = 3' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q2(b)
  {
    id: 'cgbse-g10-math-c2-ex1-q2-2',
    exerciseId: 'cgbse-g10-math-c2-ex1',
    batchNumber: 3,
    questionNumber: 7,
    shortLabel: '2(b)',
    questionType: 'mcq',
    questionText:
      'Look at the graph of the equations 3x + 6y = 15 and x + 2y = 5. What can you conclude about the solution of this system?',
    graphData: {
      title: 'Coincident Lines (Overlapping Equations)',
      xRange: [-2, 6],
      yRange: [-1, 5],
      lines: [
        {
          id: 'l1',
          label: '3x + 6y = 15',
          color: 'blue',
          points: [
            { x: 1, y: 2 },
            { x: 3, y: 1 },
            { x: 5, y: 0 },
          ],
        },
        {
          id: 'l2',
          label: 'x + 2y = 5',
          color: 'emerald',
          dashed: true,
          points: [
            { x: 1, y: 2 },
            { x: 3, y: 1 },
            { x: 5, y: 0 },
          ],
        },
      ],
      note: 'Both equations lie on the exact same straight line.',
    },
    options: [
      {
        id: 'opt-a',
        label: 'A',
        text: 'Infinitely many solutions (coincident lines; e.g., x = 1, 3, 5... and y = 2, 1, 0...)',
      },
      { id: 'opt-b', label: 'B', text: 'Unique solution at (3, 1)' },
      { id: 'opt-c', label: 'C', text: 'No solution (parallel lines)' },
      { id: 'opt-d', label: 'D', text: 'Unique solution at (5, 0)' },
    ],
    correctOptionId: 'opt-a',
    explanation:
      'Both equations represent the exact same straight line (coincident lines). Hence, there are infinitely many solutions such as (1, 2), (3, 1), and (5, 0).',
    steps: [
      { stepNumber: 1, calculation: 'Divide 3x + 6y = 15 by 3 ⇒ x + 2y = 5' },
      { stepNumber: 2, calculation: 'Common points: (1, 2), (3, 1), (5, 0)' },
      { stepNumber: 3, calculation: 'Coincident lines ⇒ Infinitely many solutions' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q2(c)
  {
    id: 'cgbse-g10-math-c2-ex1-q2-3',
    exerciseId: 'cgbse-g10-math-c2-ex1',
    batchNumber: 3,
    questionNumber: 8,
    shortLabel: '2(c)',
    questionType: 'mcq',
    questionText:
      'Look at the graph of the equations −4x + 6y = 3 and 2x − 3y = 5. What can you conclude about the solution of this system?',
    graphData: {
      title: 'Parallel Lines (No Intersection)',
      xRange: [-4, 5],
      yRange: [-4, 4],
      lines: [
        {
          id: 'l1',
          label: '−4x + 6y = 3',
          color: 'blue',
          points: [
            { x: -3, y: -1.5 },
            { x: 0, y: 0.5 },
            { x: 3, y: 2.5 },
          ],
        },
        {
          id: 'l2',
          label: '2x − 3y = 5',
          color: 'rose',
          points: [
            { x: -2, y: -3 },
            { x: 1, y: -1 },
            { x: 4, y: 1 },
          ],
        },
      ],
      note: 'Both lines have the same slope (2/3) and never intersect.',
    },
    options: [
      {
        id: 'opt-a',
        label: 'A',
        text: 'No solution (parallel lines — no values of x and y satisfy both)',
      },
      { id: 'opt-b', label: 'B', text: 'Unique solution at (1, −1)' },
      { id: 'opt-c', label: 'C', text: 'Infinitely many solutions (coincident lines)' },
      { id: 'opt-d', label: 'D', text: 'Unique solution at (0, 0.5)' },
    ],
    correctOptionId: 'opt-a',
    explanation:
      'From the graph, the two equations form parallel lines that never intersect. Therefore, the system has no solution.',
    steps: [
      { stepNumber: 1, calculation: 'Line 1 (−4x + 6y = 3): (−3, −1.5), (0, 0.5), (3, 2.5)' },
      { stepNumber: 2, calculation: 'Line 2 (2x − 3y = 5): (−2, −3), (1, −1), (4, 1)' },
      { stepNumber: 3, calculation: 'Parallel lines never intersect ⇒ No solution' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q2(d)
  {
    id: 'cgbse-g10-math-c2-ex1-q2-4',
    exerciseId: 'cgbse-g10-math-c2-ex1',
    batchNumber: 3,
    questionNumber: 9,
    shortLabel: '2(d)',
    questionType: 'dual-input',
    questionText:
      'Look at the graph of the equations x + 2y = 3 and 4x + 3y = 2. Find the unique solution values of x and y.',
    graphData: {
      title: 'Intersecting Lines (Unique Solution)',
      xRange: [-5, 4],
      yRange: [-3, 7],
      lines: [
        {
          id: 'l1',
          label: 'x + 2y = 3',
          color: 'blue',
          points: [
            { x: -3, y: 3 },
            { x: -1, y: 2 },
            { x: 1, y: 1 },
            { x: 3, y: 0 },
          ],
        },
        {
          id: 'l2',
          label: '4x + 3y = 2',
          color: 'indigo',
          points: [
            { x: -4, y: 6 },
            { x: -1, y: 2 },
            { x: 2, y: -2 },
          ],
        },
      ],
      intersection: { x: -1, y: 2 },
    },
    givenItems: [
      { label: 'Equation 1', value: 'x + 2y = 3', tone: 'blue' },
      { label: 'Equation 2', value: '4x + 3y = 2', tone: 'indigo' },
    ],
    fieldA: {
      label: 'Value of x',
      placeholder: 'Enter x',
      expected: '-1',
      mode: 'numeric',
    },
    fieldB: {
      label: 'Value of y',
      placeholder: 'Enter y',
      expected: '2',
      mode: 'numeric',
    },
    formulaHeading: 'Graphical Solution',
    solutionWorking: [
      'Line 1 (x + 2y = 3) passes through (−3, 3), (−1, 2), (1, 1), and (3, 0).',
      'Line 2 (4x + 3y = 2) passes through (−4, 6), (−1, 2), and (2, −2).',
      '',
      'Both lines intersect at (−1, 2).',
      'Unique solution: x = −1, y = 2',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: 'Line 1 points: (−3, 3), (−1, 2), (1, 1), (3, 0)' },
      { stepNumber: 2, calculation: 'Line 2 points: (−4, 6), (−1, 2), (2, −2)' },
      { stepNumber: 3, calculation: 'Intersection point: (−1, 2)' },
      { stepNumber: 4, calculation: 'Unique solution: x = −1 and y = 2' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
];

const Q1_SOLUTION_CHECK_OPTIONS = [
  { id: 'opt-a', label: 'A', text: '(a) x = 2, y = 5 only' },
  { id: 'opt-b', label: 'B', text: '(b) x = -1, y = 3 only' },
  { id: 'opt-c', label: 'C', text: 'Both (a) and (b)' },
  { id: 'opt-d', label: 'D', text: 'Neither (a) nor (b)' },
];

const Q2_SOLUTION_CHECK_OPTIONS = [
  { id: 'opt-a', label: 'A', text: '(a) x = 3, y = -1 only' },
  { id: 'opt-b', label: 'B', text: '(b) x = 1/2, y = 1/3 only' },
  { id: 'opt-c', label: 'C', text: 'Both (a) and (b)' },
  { id: 'opt-d', label: 'D', text: 'Neither (a) nor (b)' },
];

/**
 * Verified CGBSE Class 10 Mathematics Chapter 2 Exercise 2 Part 1 Textbook Questions (Q1–Q4, 18 questions)
 * Topic: Algebraic Methods & Solvability Conditions
 */
export const VERIFIED_LINEAR_EQ_EX2_QUESTIONS: InteractiveExerciseQuestion[] = [
  // Q1(i)
  {
    id: 'cgbse-g10-math-c2-ex2-q1-1',
    exerciseId: 'cgbse-g10-math-c2-ex2',
    batchNumber: 1,
    questionNumber: 1,
    shortLabel: '1(i)',
    questionType: 'mcq',
    questionText:
      'Check which of (a) x = 2, y = 5 and (b) x = -1, y = 3 is a solution of x + y = 7.',
    options: Q1_SOLUTION_CHECK_OPTIONS,
    correctOptionId: 'opt-a',
    explanation:
      'For (a): 2 + 5 = 7 (LHS = RHS). For (b): -1 + 3 = 2 ≠ 7. So only (a) is a solution.',
    steps: [
      { stepNumber: 1, calculation: 'Check (a) x = 2, y = 5: 2 + 5 = 7 (LHS = RHS)' },
      { stepNumber: 2, calculation: 'Check (b) x = −1, y = 3: −1 + 3 = 2 ≠ 7' },
      { stepNumber: 3, calculation: 'Conclusion: Only (a) x = 2, y = 5 is a solution' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q1(ii)
  {
    id: 'cgbse-g10-math-c2-ex2-q1-2',
    exerciseId: 'cgbse-g10-math-c2-ex2',
    batchNumber: 1,
    questionNumber: 2,
    shortLabel: '1(ii)',
    questionType: 'mcq',
    questionText:
      'Check which of (a) x = 2, y = 5 and (b) x = -1, y = 3 is a solution of 2x + 5y = 13.',
    options: Q1_SOLUTION_CHECK_OPTIONS,
    correctOptionId: 'opt-b',
    explanation:
      'For (a): 2(2) + 5(5) = 29 ≠ 13. For (b): 2(-1) + 5(3) = -2 + 15 = 13 (LHS = RHS). So only (b) is a solution.',
    steps: [
      { stepNumber: 1, calculation: 'Check (a) x = 2, y = 5: 2(2) + 5(5) = 29 ≠ 13' },
      { stepNumber: 2, calculation: 'Check (b) x = −1, y = 3: 2(−1) + 5(3) = −2 + 15 = 13' },
      { stepNumber: 3, calculation: 'Conclusion: Only (b) x = −1, y = 3 is a solution' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q1(iii)
  {
    id: 'cgbse-g10-math-c2-ex2-q1-3',
    exerciseId: 'cgbse-g10-math-c2-ex2',
    batchNumber: 1,
    questionNumber: 3,
    shortLabel: '1(iii)',
    questionType: 'mcq',
    questionText:
      'Check which of (a) x = 2, y = 5 and (b) x = -1, y = 3 is a solution of 2x - 3y = -11.',
    options: Q1_SOLUTION_CHECK_OPTIONS,
    correctOptionId: 'opt-c',
    explanation:
      'For (a): 2(2) - 3(5) = 4 - 15 = -11 (LHS = RHS). For (b): 2(-1) - 3(3) = -2 - 9 = -11 (LHS = RHS). So both (a) and (b) are solutions.',
    steps: [
      { stepNumber: 1, calculation: 'Check (a) x = 2, y = 5: 2(2) − 3(5) = 4 − 15 = −11' },
      { stepNumber: 2, calculation: 'Check (b) x = −1, y = 3: 2(−1) − 3(3) = −2 − 9 = −11' },
      { stepNumber: 3, calculation: 'Conclusion: Both (a) and (b) are solutions' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q1(iv)
  {
    id: 'cgbse-g10-math-c2-ex2-q1-4',
    exerciseId: 'cgbse-g10-math-c2-ex2',
    batchNumber: 1,
    questionNumber: 4,
    shortLabel: '1(iv)',
    questionType: 'mcq',
    questionText:
      'Check which of (a) x = 2, y = 5 and (b) x = -1, y = 3 is a solution of 5x + 3y = 4.',
    options: Q1_SOLUTION_CHECK_OPTIONS,
    correctOptionId: 'opt-b',
    explanation:
      'For (a): 5(2) + 3(5) = 25 ≠ 4. For (b): 5(-1) + 3(3) = -5 + 9 = 4 (LHS = RHS). So only (b) is a solution.',
    steps: [
      { stepNumber: 1, calculation: 'Check (a) x = 2, y = 5: 5(2) + 3(5) = 25 ≠ 4' },
      { stepNumber: 2, calculation: 'Check (b) x = −1, y = 3: 5(−1) + 3(3) = −5 + 9 = 4' },
      { stepNumber: 3, calculation: 'Conclusion: Only (b) x = −1, y = 3 is a solution' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q2(i)
  {
    id: 'cgbse-g10-math-c2-ex2-q2-1',
    exerciseId: 'cgbse-g10-math-c2-ex2',
    batchNumber: 1,
    questionNumber: 5,
    shortLabel: '2(i)',
    questionType: 'mcq',
    questionText:
      'Check which of (a) x = 3, y = -1 and (b) x = 1/2, y = 1/3 is a solution of the system 2x + 5y = 1 and 2x + 3y = 3.',
    options: Q2_SOLUTION_CHECK_OPTIONS,
    correctOptionId: 'opt-a',
    explanation:
      'Put x = 3, y = -1: 2(3) + 5(-1) = 6 - 5 = 1 and 2(3) + 3(-1) = 6 - 3 = 3 (LHS = RHS for both). So only (a) is the solution.',
    steps: [
      { stepNumber: 1, calculation: '(a) Eq 1: 2(3) + 5(−1) = 6 − 5 = 1 (LHS = RHS)' },
      { stepNumber: 2, calculation: '(a) Eq 2: 2(3) + 3(−1) = 6 − 3 = 3 (LHS = RHS)' },
      { stepNumber: 3, calculation: '(b) Eq 1: 2(1/2) + 5(1/3) = 8/3 ≠ 1' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q2(ii)
  {
    id: 'cgbse-g10-math-c2-ex2-q2-2',
    exerciseId: 'cgbse-g10-math-c2-ex2',
    batchNumber: 1,
    questionNumber: 6,
    shortLabel: '2(ii)',
    questionType: 'mcq',
    questionText:
      'Check which of (a) x = 3, y = -1 and (b) x = 1/2, y = 1/3 is a solution of the system x + y = 5xy and 3x + 2y = 13xy.',
    options: Q2_SOLUTION_CHECK_OPTIONS,
    correctOptionId: 'opt-b',
    explanation:
      'Put x = 1/2, y = 1/3: 1/2 + 1/3 = 5/6 = 5(1/2)(1/3) and 3(1/2) + 2(1/3) = 3/2 + 2/3 = 13/6 = 13(1/2)(1/3). So only (b) is the solution.',
    steps: [
      { stepNumber: 1, calculation: '(a) Eq 1: 3 + (−1) = 2 ≠ 5(3)(−1) = −15' },
      { stepNumber: 2, calculation: '(b) Eq 1: 1/2 + 1/3 = 5/6 = 5(1/2)(1/3)' },
      { stepNumber: 3, calculation: '(b) Eq 2: 3(1/2) + 2(1/3) = 13/6 = 13(1/2)(1/3)' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q2(iii)
  {
    id: 'cgbse-g10-math-c2-ex2-q2-3',
    exerciseId: 'cgbse-g10-math-c2-ex2',
    batchNumber: 1,
    questionNumber: 7,
    shortLabel: '2(iii)',
    questionType: 'mcq',
    questionText:
      'Check which of (a) x = 3, y = -1 and (b) x = 1/2, y = 1/3 is a solution of the system 2x - 3/y = 9 and 3x + 7/y = 2.',
    options: Q2_SOLUTION_CHECK_OPTIONS,
    correctOptionId: 'opt-a',
    explanation:
      'Put x = 3, y = -1: 2(3) - 3/(-1) = 6 + 3 = 9 and 3(3) + 7/(-1) = 9 - 7 = 2 (LHS = RHS for both). So only (a) is the solution.',
    steps: [
      { stepNumber: 1, calculation: '(a) Eq 1: 2(3) − 3/(−1) = 6 + 3 = 9 (LHS = RHS)' },
      { stepNumber: 2, calculation: '(a) Eq 2: 3(3) + 7/(−1) = 9 − 7 = 2 (LHS = RHS)' },
      { stepNumber: 3, calculation: '(b) Eq 1: 2(1/2) − 3/(1/3) = 1 − 9 = −8 ≠ 9' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q2(iv)
  {
    id: 'cgbse-g10-math-c2-ex2-q2-4',
    exerciseId: 'cgbse-g10-math-c2-ex2',
    batchNumber: 1,
    questionNumber: 8,
    shortLabel: '2(iv)',
    questionType: 'mcq',
    questionText:
      'Check which of (a) x = 3, y = -1 and (b) x = 1/2, y = 1/3 is a solution of the system 2x + 5y = 8/3 and 3x - 2y = 5/6.',
    options: Q2_SOLUTION_CHECK_OPTIONS,
    correctOptionId: 'opt-b',
    explanation:
      'Put x = 1/2, y = 1/3: 2(1/2) + 5(1/3) = 1 + 5/3 = 8/3 and 3(1/2) - 2(1/3) = 3/2 - 2/3 = (9 - 4)/6 = 5/6. So only (b) is the solution.',
    steps: [
      { stepNumber: 1, calculation: '(a) Eq 1: 2(3) + 5(−1) = 1 ≠ 8/3' },
      { stepNumber: 2, calculation: '(b) Eq 1: 2(1/2) + 5(1/3) = 1 + 5/3 = 8/3' },
      { stepNumber: 3, calculation: '(b) Eq 2: 3(1/2) − 2(1/3) = (9 − 4)/6 = 5/6' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q3(i)
  {
    id: 'cgbse-g10-math-c2-ex2-q3-1',
    exerciseId: 'cgbse-g10-math-c2-ex2',
    batchNumber: 1,
    questionNumber: 9,
    shortLabel: '3(i)',
    questionType: 'dual-input',
    questionText:
      'Solve the following system of equations by any method: x - y = -1 and 3x - 2y = 12.',
    givenItems: [
      { label: 'Equation 1', value: 'x − y = −1', tone: 'blue' },
      { label: 'Equation 2', value: '3x − 2y = 12', tone: 'indigo' },
    ],
    fieldA: {
      label: 'Value of x',
      placeholder: 'Enter x',
      expected: '14',
      mode: 'numeric',
    },
    fieldB: {
      label: 'Value of y',
      placeholder: 'Enter y',
      expected: '15',
      mode: 'numeric',
    },
    formulaHeading: 'Substitution Method',
    solutionWorking: [
      'From eq (i): x − y = −1 ⇒ x = y − 1',
      '',
      'Substitute x = y − 1 in eq (ii):',
      '3(y − 1) − 2y = 12',
      '⇒ 3y − 3 − 2y = 12',
      '⇒ y − 3 = 12 ⇒ y = 15',
      '',
      'Then x = 15 − 1 = 14',
      'Unique solution: x = 14, y = 15',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: 'From eq (i): x = y − 1' },
      { stepNumber: 2, calculation: 'Substitute in eq (ii): 3(y − 1) − 2y = 12' },
      { stepNumber: 3, calculation: 'y − 3 = 12 ⇒ y = 15' },
      { stepNumber: 4, calculation: 'x = 15 − 1 = 14' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q3(ii)
  {
    id: 'cgbse-g10-math-c2-ex2-q3-2',
    exerciseId: 'cgbse-g10-math-c2-ex2',
    batchNumber: 1,
    questionNumber: 10,
    shortLabel: '3(ii)',
    questionType: 'mcq',
    questionText:
      'Solve the following system of equations by any method: x - 2y = 5 and 2x - 4y = 6.',
    options: [
      { id: 'opt-a', label: 'A', text: 'No solution (parallel lines)' },
      { id: 'opt-b', label: 'B', text: 'Infinitely many solutions (coincident lines)' },
      { id: 'opt-c', label: 'C', text: 'Unique solution: x = 5, y = 0' },
      { id: 'opt-d', label: 'D', text: 'Unique solution: x = 3, y = -1' },
    ],
    correctOptionId: 'opt-a',
    explanation:
      'From eq (i): x = 5 + 2y. Putting in eq (ii): 2(5 + 2y) - 4y = 6 ⇒ 10 = 6 (contradiction; a₁/a₂ = b₁/b₂ ≠ c₁/c₂). Therefore, the system has no solution (parallel lines).',
    steps: [
      { stepNumber: 1, calculation: 'From eq (i): x = 5 + 2y' },
      { stepNumber: 2, calculation: 'Substitute in eq (ii): 2(5 + 2y) − 4y = 6 ⇒ 10 = 6' },
      { stepNumber: 3, calculation: 'Ratios: a₁/a₂ = 1/2, b₁/b₂ = −2/−4 = 1/2, c₁/c₂ = 5/6' },
      { stepNumber: 4, calculation: 'a₁/a₂ = b₁/b₂ ≠ c₁/c₂ ⇒ No solution (parallel lines)' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q3(iii)
  {
    id: 'cgbse-g10-math-c2-ex2-q3-3',
    exerciseId: 'cgbse-g10-math-c2-ex2',
    batchNumber: 1,
    questionNumber: 11,
    shortLabel: '3(iii)',
    questionType: 'dual-input',
    questionText:
      'Solve the following system of equations by any method: x + y = 6 and x = y + 2.',
    givenItems: [
      { label: 'Equation 1', value: 'x + y = 6', tone: 'blue' },
      { label: 'Equation 2', value: 'x = y + 2', tone: 'indigo' },
    ],
    fieldA: {
      label: 'Value of x',
      placeholder: 'Enter x',
      expected: '4',
      mode: 'numeric',
    },
    fieldB: {
      label: 'Value of y',
      placeholder: 'Enter y',
      expected: '2',
      mode: 'numeric',
    },
    formulaHeading: 'Substitution Method',
    solutionWorking: [
      'Substitute x = y + 2 from eq (ii) into eq (i):',
      '(y + 2) + y = 6',
      '⇒ 2y + 2 = 6',
      '⇒ 2y = 4 ⇒ y = 2',
      '',
      'Then x = 2 + 2 = 4',
      'Unique solution: x = 4, y = 2',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: 'Substitute x = y + 2 into x + y = 6' },
      { stepNumber: 2, calculation: '2y + 2 = 6 ⇒ 2y = 4' },
      { stepNumber: 3, calculation: 'y = 2' },
      { stepNumber: 4, calculation: 'x = 2 + 2 = 4' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q3(iv)
  {
    id: 'cgbse-g10-math-c2-ex2-q3-4',
    exerciseId: 'cgbse-g10-math-c2-ex2',
    batchNumber: 1,
    questionNumber: 12,
    shortLabel: '3(iv)',
    questionType: 'mcq',
    questionText:
      'Solve the following system of equations by any method: 5x - 8y = -1 and 3x - (24/5)y + 3/5 = 0.',
    options: [
      { id: 'opt-a', label: 'A', text: 'Infinitely many solutions (coincident lines)' },
      { id: 'opt-b', label: 'B', text: 'No solution (parallel lines)' },
      { id: 'opt-c', label: 'C', text: 'Unique solution: x = 1, y = 3/4' },
      { id: 'opt-d', label: 'D', text: 'Unique solution: x = 3, y = 2' },
    ],
    correctOptionId: 'opt-a',
    explanation:
      'Multiply eq (ii) by 5: 15x - 24y = -3. Comparing with 5x - 8y = -1: a₁/a₂ = 5/15 = 1/3, b₁/b₂ = -8/-24 = 1/3, c₁/c₂ = -1/-3 = 1/3. Since a₁/a₂ = b₁/b₂ = c₁/c₂, the lines are coincident with infinitely many solutions.',
    steps: [
      { stepNumber: 1, calculation: 'Multiply eq (ii) by 5: 15x − 24y = −3' },
      { stepNumber: 2, calculation: 'a₁/a₂ = 5/15 = 1/3, b₁/b₂ = −8/−24 = 1/3' },
      { stepNumber: 3, calculation: 'c₁/c₂ = −1/−3 = 1/3' },
      { stepNumber: 4, calculation: 'a₁/a₂ = b₁/b₂ = c₁/c₂ ⇒ Infinitely many solutions' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q3(v)
  {
    id: 'cgbse-g10-math-c2-ex2-q3-5',
    exerciseId: 'cgbse-g10-math-c2-ex2',
    batchNumber: 1,
    questionNumber: 13,
    shortLabel: '3(v)',
    questionType: 'mcq',
    questionText:
      'Solve the following system of equations by any method: 3x - 4y - 1 = 0 and 2x - (8/3)y + 5 = 0.',
    options: [
      { id: 'opt-a', label: 'A', text: 'No solution (parallel lines)' },
      { id: 'opt-b', label: 'B', text: 'Infinitely many solutions (coincident lines)' },
      { id: 'opt-c', label: 'C', text: 'Unique solution: x = 1, y = 1/2' },
      { id: 'opt-d', label: 'D', text: 'Unique solution: x = -1, y = -1' },
    ],
    correctOptionId: 'opt-a',
    explanation:
      'Rewrite as 3x - 4y = 1 and (multiplying eq (ii) by 3) 6x - 8y = -15. Here a₁/a₂ = 3/6 = 1/2, b₁/b₂ = -4/-8 = 1/2, c₁/c₂ = 1/-15. Since a₁/a₂ = b₁/b₂ ≠ c₁/c₂, the lines are parallel with no solution.',
    steps: [
      { stepNumber: 1, calculation: 'Eq (i): 3x − 4y = 1; Eq (ii) × 3: 6x − 8y = −15' },
      { stepNumber: 2, calculation: 'a₁/a₂ = 3/6 = 1/2, b₁/b₂ = −4/−8 = 1/2' },
      { stepNumber: 3, calculation: 'c₁/c₂ = 1/−15' },
      { stepNumber: 4, calculation: 'a₁/a₂ = b₁/b₂ ≠ c₁/c₂ ⇒ No solution (parallel lines)' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q3(vi)
  {
    id: 'cgbse-g10-math-c2-ex2-q3-6',
    exerciseId: 'cgbse-g10-math-c2-ex2',
    batchNumber: 1,
    questionNumber: 14,
    shortLabel: '3(vi)',
    questionType: 'mcq',
    questionText:
      'Solve the following system of equations by any method: x + 2y = 8 and 2x + 4y = 16.',
    options: [
      { id: 'opt-a', label: 'A', text: 'Infinitely many solutions (coincident lines)' },
      { id: 'opt-b', label: 'B', text: 'No solution (parallel lines)' },
      { id: 'opt-c', label: 'C', text: 'Unique solution: x = 4, y = 2' },
      { id: 'opt-d', label: 'D', text: 'Unique solution: x = 2, y = 3' },
    ],
    correctOptionId: 'opt-a',
    explanation:
      'a₁/a₂ = 1/2, b₁/b₂ = 2/4 = 1/2, c₁/c₂ = 8/16 = 1/2. Since a₁/a₂ = b₁/b₂ = c₁/c₂, the lines are coincident with infinitely many solutions.',
    steps: [
      { stepNumber: 1, calculation: 'Compare ratios for x + 2y = 8 and 2x + 4y = 16' },
      { stepNumber: 2, calculation: 'a₁/a₂ = 1/2, b₁/b₂ = 2/4 = 1/2, c₁/c₂ = 8/16 = 1/2' },
      { stepNumber: 3, calculation: 'a₁/a₂ = b₁/b₂ = c₁/c₂ ⇒ Infinitely many solutions' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q4(i)
  {
    id: 'cgbse-g10-math-c2-ex2-q4-1',
    exerciseId: 'cgbse-g10-math-c2-ex2',
    batchNumber: 1,
    questionNumber: 15,
    shortLabel: '4(i)',
    questionType: 'dual-input',
    questionText:
      'Solve the following system of equations for x and y: x + y = 7 and x - y = -1.',
    givenItems: [
      { label: 'Equation 1', value: 'x + y = 7', tone: 'blue' },
      { label: 'Equation 2', value: 'x − y = −1', tone: 'indigo' },
    ],
    fieldA: {
      label: 'Value of x',
      placeholder: 'Enter x',
      expected: '3',
      mode: 'numeric',
    },
    fieldB: {
      label: 'Value of y',
      placeholder: 'Enter y',
      expected: '4',
      mode: 'numeric',
    },
    formulaHeading: 'Substitution Method',
    solutionWorking: [
      'From eq (i): x = 7 − y',
      '',
      'Put in eq (ii): (7 − y) − y = −1',
      '⇒ 7 − 2y = −1',
      '⇒ 2y = 8 ⇒ y = 4',
      '',
      'Then x = 7 − 4 = 3',
      'Solution: x = 3, y = 4',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: 'From eq (i): x = 7 − y' },
      { stepNumber: 2, calculation: 'Substitute in eq (ii): (7 − y) − y = −1' },
      { stepNumber: 3, calculation: '7 − 2y = −1 ⇒ 2y = 8 ⇒ y = 4' },
      { stepNumber: 4, calculation: 'x = 7 − 4 = 3' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q4(ii)
  {
    id: 'cgbse-g10-math-c2-ex2-q4-2',
    exerciseId: 'cgbse-g10-math-c2-ex2',
    batchNumber: 1,
    questionNumber: 16,
    shortLabel: '4(ii)',
    questionType: 'dual-input',
    questionText:
      'Solve the following system of equations for x and y: 2x + y = 8 and x - 2y = -1.',
    givenItems: [
      { label: 'Equation 1', value: '2x + y = 8', tone: 'blue' },
      { label: 'Equation 2', value: 'x − 2y = −1', tone: 'indigo' },
    ],
    fieldA: {
      label: 'Value of x',
      placeholder: 'Enter x',
      expected: '3',
      mode: 'numeric',
    },
    fieldB: {
      label: 'Value of y',
      placeholder: 'Enter y',
      expected: '2',
      mode: 'numeric',
    },
    formulaHeading: 'Substitution Method',
    solutionWorking: [
      'From eq (ii): x = 2y − 1',
      '',
      'Put in eq (i): 2(2y − 1) + y = 8',
      '⇒ 4y − 2 + y = 8',
      '⇒ 5y = 10 ⇒ y = 2',
      '',
      'Then x = 2(2) − 1 = 3',
      'Solution: x = 3, y = 2',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: 'From eq (ii): x = 2y − 1' },
      { stepNumber: 2, calculation: 'Substitute in eq (i): 2(2y − 1) + y = 8' },
      { stepNumber: 3, calculation: '5y − 2 = 8 ⇒ 5y = 10 ⇒ y = 2' },
      { stepNumber: 4, calculation: 'x = 2(2) − 1 = 3' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q4(iii)
  {
    id: 'cgbse-g10-math-c2-ex2-q4-3',
    exerciseId: 'cgbse-g10-math-c2-ex2',
    batchNumber: 1,
    questionNumber: 17,
    shortLabel: '4(iii)',
    questionType: 'dual-input',
    questionText:
      'Solve the following system of equations for x and y: 4x + 3y = 5 and 2x - y = 2.',
    givenItems: [
      { label: 'Equation 1', value: '4x + 3y = 5', tone: 'blue' },
      { label: 'Equation 2', value: '2x − y = 2', tone: 'indigo' },
    ],
    fieldA: {
      label: 'Value of x',
      placeholder: 'Enter x',
      expected: '1.1',
      hint: 'Accepts decimal (1.1) or fraction (11/10)',
      mode: 'numeric',
    },
    fieldB: {
      label: 'Value of y',
      placeholder: 'Enter y',
      expected: '0.2',
      hint: 'Accepts decimal (0.2) or fraction (1/5)',
      mode: 'numeric',
    },
    formulaHeading: 'Elimination Method',
    solutionWorking: [
      'Multiply eq (ii) by 3: 6x − 3y = 6',
      '',
      'Add to eq (i): (4x + 3y) + (6x − 3y) = 5 + 6',
      '⇒ 10x = 11 ⇒ x = 11/10 = 1.1',
      '',
      'Substitute x = 1.1 into eq (ii):',
      '2(1.1) − y = 2 ⇒ y = 2.2 − 2 = 0.2 (or 1/5)',
      'Solution: x = 1.1 (11/10), y = 0.2 (1/5)',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: 'Multiply eq (ii) by 3: 6x − 3y = 6' },
      { stepNumber: 2, calculation: 'Add to eq (i): 10x = 11 ⇒ x = 11/10 = 1.1' },
      { stepNumber: 3, calculation: 'Put x = 1.1 in eq (ii): 2(1.1) − y = 2' },
      { stepNumber: 4, calculation: 'y = 2.2 − 2 = 0.2 (1/5)' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q4(iv)
  {
    id: 'cgbse-g10-math-c2-ex2-q4-4',
    exerciseId: 'cgbse-g10-math-c2-ex2',
    batchNumber: 1,
    questionNumber: 18,
    shortLabel: '4(iv)',
    questionType: 'dual-input',
    questionText:
      'Solve the following system of equations for x and y: √7x + √11y = 0 and √3x - √5y = 0.',
    givenItems: [
      { label: 'Equation 1', value: '√7x + √11y = 0', tone: 'blue' },
      { label: 'Equation 2', value: '√3x − √5y = 0', tone: 'indigo' },
    ],
    fieldA: {
      label: 'Value of x',
      placeholder: 'Enter x',
      expected: '0',
      mode: 'numeric',
    },
    fieldB: {
      label: 'Value of y',
      placeholder: 'Enter y',
      expected: '0',
      mode: 'numeric',
    },
    formulaHeading: 'Substitution Method',
    solutionWorking: [
      'From eq (i): y = −(√7 / √11)x',
      '',
      'Substitute in eq (ii):',
      '√3x − √5(−(√7 / √11)x) = 0',
      '⇒ (√3 + √35 / √11)x = 0',
      '⇒ ((√33 + √35) / √11)x = 0',
      '',
      'Since (√33 + √35) / √11 ≠ 0, we get x = 0',
      'Therefore y = −(√7 / √11)(0) = 0',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: 'From eq (i): y = −(√7/√11)x' },
      { stepNumber: 2, calculation: 'Substitute in eq (ii): (√3 + √35/√11)x = 0' },
      { stepNumber: 3, calculation: '((√33 + √35)/√11)x = 0 ⇒ x = 0' },
      { stepNumber: 4, calculation: 'y = −(√7/√11)(0) = 0' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q5
  {
    id: 'cgbse-g10-math-c2-ex2-q5',
    exerciseId: 'cgbse-g10-math-c2-ex2',
    batchNumber: 2,
    questionNumber: 19,
    shortLabel: '5',
    questionType: 'expression',
    questionText:
      'The cost of 15 kg of tea and 17 kg of coffee is ₹183, and the cost of 25 kg of tea and 13 kg of coffee is ₹213. Find the cost of 7 kg of tea and 1 kg of coffee.',
    givenItems: [
      { label: '15 kg tea + 17 kg coffee', value: '₹183', tone: 'blue' },
      { label: '25 kg tea + 13 kg coffee', value: '₹213', tone: 'indigo' },
    ],
    answerLabel: 'Cost of 7 kg tea + 1 kg coffee',
    answerPlaceholder: 'Enter amount',
    expectedAnswer: '43.8',
    unitSuffix: '₹',
    inputHint: 'Accepts decimal (43.8 or 43.80) or fraction (219/5)',
    formulaHeading: 'Elimination Method',
    solutionWorking: [
      'Let cost of 1 kg tea = ₹x and 1 kg coffee = ₹y.',
      'Eq (i):  15x + 17y = 183',
      'Eq (ii): 25x + 13y = 213',
      '',
      'Multiply (i) by 5 and (ii) by 3:',
      '  75x + 85y = 915',
      '  75x + 39y = 639',
      'Subtracting: 46y = 276 ⇒ y = 6',
      '',
      'Put y = 6 in (i): 15x + 102 = 183 ⇒ 15x = 81 ⇒ x = 5.4',
      'Cost of 7 kg tea + 1 kg coffee = 7(5.4) + 6 = 37.8 + 6 = ₹43.80',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: 'Eq (i): 15x + 17y = 183; Eq (ii): 25x + 13y = 213' },
      { stepNumber: 2, calculation: '5×(i) − 3×(ii): 46y = 276 ⇒ y = 6' },
      { stepNumber: 3, calculation: '15x + 102 = 183 ⇒ 15x = 81 ⇒ x = 5.4' },
      { stepNumber: 4, calculation: '7(5.4) + 6 = 37.8 + 6 = ₹43.80 (219/5)' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q6
  {
    id: 'cgbse-g10-math-c2-ex2-q6',
    exerciseId: 'cgbse-g10-math-c2-ex2',
    batchNumber: 2,
    questionNumber: 20,
    shortLabel: '6',
    questionType: 'dual-input',
    questionText:
      'A person has some pigeons and some cows. The total number of their eyes is 120 and the total number of their legs is 180. Find how many pigeons and cows the person has.',
    givenItems: [
      { label: 'Total eyes', value: '120', tone: 'blue' },
      { label: 'Total legs', value: '180', tone: 'indigo' },
    ],
    fieldA: {
      label: 'Number of pigeons',
      placeholder: 'Enter pigeons',
      expected: '30',
      mode: 'numeric',
    },
    fieldB: {
      label: 'Number of cows',
      placeholder: 'Enter cows',
      expected: '30',
      mode: 'numeric',
    },
    formulaHeading: 'Elimination Method',
    solutionWorking: [
      'Let pigeons = x and cows = y.',
      'Total eyes: 2x + 2y = 120  ...(i)',
      'Total legs: 2x + 4y = 180  ...(ii)',
      '',
      'Subtract (i) from (ii):',
      '2y = 60 ⇒ y = 30',
      '',
      'Put y = 30 in (i):',
      '2x + 60 = 120 ⇒ 2x = 60 ⇒ x = 30',
      'Therefore, 30 pigeons and 30 cows.',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: 'Eyes: 2x + 2y = 120; Legs: 2x + 4y = 180' },
      { stepNumber: 2, calculation: 'Subtract (i) from (ii): 2y = 60 ⇒ y = 30' },
      { stepNumber: 3, calculation: 'Put y = 30 in (i): 2x + 60 = 120 ⇒ x = 30' },
      { stepNumber: 4, calculation: 'Answer: 30 pigeons and 30 cows' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q7
  {
    id: 'cgbse-g10-math-c2-ex2-q7',
    exerciseId: 'cgbse-g10-math-c2-ex2',
    batchNumber: 2,
    questionNumber: 21,
    shortLabel: '7',
    questionType: 'dual-input',
    questionText:
      'A bag contains a total of 94 coins of 50 paise and 25 paise. If the total amount in the bag is ₹29.75, find the number of 25-paise and 50-paise coins in the bag.',
    givenItems: [
      { label: 'Total coins', value: '94', tone: 'blue' },
      { label: 'Total amount', value: '₹29.75 (2975 p)', tone: 'indigo' },
    ],
    fieldA: {
      label: '25-paise coins',
      placeholder: 'Enter count',
      expected: '69',
      mode: 'numeric',
    },
    fieldB: {
      label: '50-paise coins',
      placeholder: 'Enter count',
      expected: '25',
      mode: 'numeric',
    },
    formulaHeading: 'Elimination Method',
    solutionWorking: [
      'Let 25-paise coins = x and 50-paise coins = y.',
      'Eq (i):  x + y = 94',
      'Since ₹29.75 = 2975 paise:',
      'Eq (ii): 25x + 50y = 2975',
      '',
      'Multiply (i) by 25: 25x + 25y = 2350',
      'Subtract from (ii): 25y = 625 ⇒ y = 25',
      '',
      'Put y = 25 in (i): x = 94 − 25 = 69',
      'Therefore, 69 coins of 25 paise and 25 coins of 50 paise.',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: 'Eq (i): x + y = 94; Eq (ii): 25x + 50y = 2975' },
      { stepNumber: 2, calculation: '25×(i): 25x + 25y = 2350' },
      { stepNumber: 3, calculation: 'Subtract from (ii): 25y = 625 ⇒ y = 25' },
      { stepNumber: 4, calculation: 'x = 94 − 25 = 69' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q8
  {
    id: 'cgbse-g10-math-c2-ex2-q8',
    exerciseId: 'cgbse-g10-math-c2-ex2',
    batchNumber: 2,
    questionNumber: 22,
    shortLabel: '8',
    questionType: 'dual-input',
    questionText:
      'The sum of two numbers is 25 and the sum of their reciprocals is 1/4. Find the two numbers. [Hint: (x - y)² = (x + y)² - 4xy]',
    givenItems: [
      { label: 'Sum (x + y)', value: '25', tone: 'blue' },
      { label: '1/x + 1/y', value: '1/4', tone: 'indigo' },
    ],
    fieldA: {
      label: 'Larger number',
      placeholder: 'Enter larger number',
      expected: '20',
      mode: 'numeric',
    },
    fieldB: {
      label: 'Smaller number',
      placeholder: 'Enter smaller number',
      expected: '5',
      mode: 'numeric',
    },
    formulaHeading: 'Algebraic Identity Method',
    solutionWorking: [
      'Let the numbers be x and y (x > y).',
      'Eq (i): x + y = 25',
      'Given 1/x + 1/y = 1/4 ⇒ (x + y)/xy = 1/4 ⇒ xy = 4(25) = 100',
      '',
      '(x − y)² = (x + y)² − 4xy = 25² − 4(100) = 625 − 400 = 225',
      '⇒ x − y = 15  ...(ii)',
      '',
      'Adding (i) and (ii): 2x = 40 ⇒ x = 20',
      'Then y = 25 − 20 = 5',
      'The numbers are 20 and 5.',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: 'x + y = 25 and (x + y)/xy = 1/4 ⇒ xy = 100' },
      { stepNumber: 2, calculation: '(x − y)² = 25² − 4(100) = 225 ⇒ x − y = 15' },
      { stepNumber: 3, calculation: 'Add (i) and (ii): 2x = 40 ⇒ x = 20' },
      { stepNumber: 4, calculation: 'y = 25 − 20 = 5' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q9
  {
    id: 'cgbse-g10-math-c2-ex2-q9',
    exerciseId: 'cgbse-g10-math-c2-ex2',
    batchNumber: 2,
    questionNumber: 23,
    shortLabel: '9',
    questionType: 'dual-input',
    questionText:
      'The difference of two numbers is 14 and the difference of their squares is 448. Find the two numbers. [Hint: x² - y² = (x + y)(x - y)]',
    givenItems: [
      { label: 'Difference (x − y)', value: '14', tone: 'blue' },
      { label: 'x² − y²', value: '448', tone: 'indigo' },
    ],
    fieldA: {
      label: 'Larger number',
      placeholder: 'Enter larger number',
      expected: '23',
      mode: 'numeric',
    },
    fieldB: {
      label: 'Smaller number',
      placeholder: 'Enter smaller number',
      expected: '9',
      mode: 'numeric',
    },
    formulaHeading: 'Algebraic Identity Method',
    solutionWorking: [
      'Let the numbers be x and y (x > y).',
      'Eq (i): x − y = 14',
      'Given x² − y² = 448 ⇒ (x + y)(x − y) = 448',
      '⇒ (x + y)(14) = 448 ⇒ x + y = 32  ...(ii)',
      '',
      'Adding (i) and (ii): 2x = 46 ⇒ x = 23',
      'Put x = 23 in (i): 23 − y = 14 ⇒ y = 9',
      'The numbers are 23 and 9.',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: 'x − y = 14 and (x + y)(x − y) = 448' },
      { stepNumber: 2, calculation: 'x + y = 448 / 14 = 32' },
      { stepNumber: 3, calculation: 'Add (i) and (ii): 2x = 46 ⇒ x = 23' },
      { stepNumber: 4, calculation: '23 − y = 14 ⇒ y = 9' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q10
  {
    id: 'cgbse-g10-math-c2-ex2-q10',
    exerciseId: 'cgbse-g10-math-c2-ex2',
    batchNumber: 2,
    questionNumber: 24,
    shortLabel: '10',
    questionType: 'dual-input',
    questionText:
      'The product of two numbers is 45 and their sum is 14. Find the two numbers.',
    givenItems: [
      { label: 'Product (xy)', value: '45', tone: 'blue' },
      { label: 'Sum (x + y)', value: '14', tone: 'indigo' },
    ],
    fieldA: {
      label: 'Larger number',
      placeholder: 'Enter larger number',
      expected: '9',
      mode: 'numeric',
    },
    fieldB: {
      label: 'Smaller number',
      placeholder: 'Enter smaller number',
      expected: '5',
      mode: 'numeric',
    },
    formulaHeading: 'Algebraic Identity Method',
    solutionWorking: [
      'Let the numbers be x and y (x > y).',
      'Given xy = 45 and x + y = 14  ...(i)',
      '',
      '(x − y)² = (x + y)² − 4xy = 14² − 4(45) = 196 − 180 = 16',
      '⇒ x − y = 4  ...(ii)',
      '',
      'Adding (i) and (ii): 2x = 18 ⇒ x = 9',
      'Then y = 14 − 9 = 5',
      'The numbers are 9 and 5.',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: 'Given x + y = 14 and xy = 45' },
      { stepNumber: 2, calculation: '(x − y)² = 14² − 4(45) = 16 ⇒ x − y = 4' },
      { stepNumber: 3, calculation: 'Add (i) and (ii): 2x = 18 ⇒ x = 9' },
      { stepNumber: 4, calculation: 'y = 14 − 9 = 5' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q11
  {
    id: 'cgbse-g10-math-c2-ex2-q11',
    exerciseId: 'cgbse-g10-math-c2-ex2',
    batchNumber: 2,
    questionNumber: 25,
    shortLabel: '11',
    questionType: 'dual-input',
    questionText:
      "Five years ago, my age was 3 times my son's age. Ten years later, my age will be twice my son's age. Find the present ages of myself and my son.",
    givenItems: [
      { label: '5 years ago', value: 'x − 5 = 3(y − 5)', tone: 'blue' },
      { label: '10 years later', value: 'x + 10 = 2(y + 10)', tone: 'indigo' },
    ],
    fieldA: {
      label: 'My present age',
      placeholder: 'Enter age',
      expected: '50',
      unitSuffix: 'years',
      mode: 'numeric',
    },
    fieldB: {
      label: "Son's present age",
      placeholder: 'Enter age',
      expected: '20',
      unitSuffix: 'years',
      mode: 'numeric',
    },
    formulaHeading: 'Substitution Method',
    solutionWorking: [
      "Let my present age = x years and son's present age = y years.",
      '5 years ago:  x − 5 = 3(y − 5) ⇒ x − 3y = −10  ...(i)',
      '10 years later: x + 10 = 2(y + 10) ⇒ x − 2y = 10  ...(ii)',
      '',
      'From (ii): x = 10 + 2y',
      'Put in (i): (10 + 2y) − 3y = −10 ⇒ −y = −20 ⇒ y = 20',
      'Then x = 10 + 2(20) = 50',
      'Present ages are 50 years and 20 years.',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: 'Eq (i): x − 3y = −10; Eq (ii): x − 2y = 10' },
      { stepNumber: 2, calculation: 'From (ii): x = 10 + 2y' },
      { stepNumber: 3, calculation: '(10 + 2y) − 3y = −10 ⇒ y = 20' },
      { stepNumber: 4, calculation: 'x = 10 + 2(20) = 50' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q12
  {
    id: 'cgbse-g10-math-c2-ex2-q12',
    exerciseId: 'cgbse-g10-math-c2-ex2',
    batchNumber: 2,
    questionNumber: 26,
    shortLabel: '12',
    questionType: 'dual-input',
    questionText:
      'The distance between two places A and B is 70 km. Two cars start from A and B respectively. If they travel in the same direction, they meet after 7 hours; if they travel towards each other, they meet after 1 hour. Find the speeds of the two cars.',
    givenItems: [
      { label: 'Distance AB', value: '70 km', tone: 'blue' },
      { label: 'Meeting times', value: '7 hrs (same) / 1 hr (opp.)', tone: 'indigo' },
    ],
    fieldA: {
      label: 'Speed of Car A',
      placeholder: 'Enter speed',
      expected: '40',
      unitSuffix: 'km/h',
      mode: 'numeric',
    },
    fieldB: {
      label: 'Speed of Car B',
      placeholder: 'Enter speed',
      expected: '30',
      unitSuffix: 'km/h',
      mode: 'numeric',
    },
    formulaHeading: 'Elimination Method',
    solutionWorking: [
      'Let speed of Car A = x km/h and Car B = y km/h (x > y).',
      'Same direction (7 hours): 7x − 7y = 70 ⇒ x − y = 10  ...(i)',
      'Opposite direction (1 hour): x + y = 70  ...(ii)',
      '',
      'Adding (i) and (ii): 2x = 80 ⇒ x = 40',
      'Put x = 40 in (i): 40 − y = 10 ⇒ y = 30',
      'Speeds are 40 km/h and 30 km/h.',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: 'Same direction: 7(x − y) = 70 ⇒ x − y = 10' },
      { stepNumber: 2, calculation: 'Opposite direction: x + y = 70' },
      { stepNumber: 3, calculation: 'Add (i) and (ii): 2x = 80 ⇒ x = 40 km/h' },
      { stepNumber: 4, calculation: '40 − y = 10 ⇒ y = 30 km/h' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q13
  {
    id: 'cgbse-g10-math-c2-ex2-q13',
    exerciseId: 'cgbse-g10-math-c2-ex2',
    batchNumber: 2,
    questionNumber: 27,
    shortLabel: '13',
    questionType: 'dual-input',
    questionText:
      'Some students are sitting in two rooms A and B of a school. When 10 students are sent from A to B, the number of students in both rooms becomes equal. When 20 students are sent from B to A, the number of students in A becomes double that of B. Find the number of students in each room.',
    givenItems: [
      { label: '10 sent A → B', value: 'x − 10 = y + 10', tone: 'blue' },
      { label: '20 sent B → A', value: 'x + 20 = 2(y − 20)', tone: 'indigo' },
    ],
    fieldA: {
      label: 'Students in Room A',
      placeholder: 'Enter count',
      expected: '100',
      mode: 'numeric',
    },
    fieldB: {
      label: 'Students in Room B',
      placeholder: 'Enter count',
      expected: '80',
      mode: 'numeric',
    },
    formulaHeading: 'Elimination Method',
    solutionWorking: [
      'Let students in Room A = x and Room B = y.',
      'Condition 1: x − 10 = y + 10 ⇒ x − y = 20  ...(i)',
      'Condition 2: x + 20 = 2(y − 20) ⇒ x − 2y = −60  ...(ii)',
      '',
      'Subtract (ii) from (i): y = 80',
      'Put y = 80 in (i): x − 80 = 20 ⇒ x = 100',
      'Room A has 100 students and Room B has 80 students.',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: 'Eq (i): x − y = 20; Eq (ii): x − 2y = −60' },
      { stepNumber: 2, calculation: 'Subtract (ii) from (i): y = 80' },
      { stepNumber: 3, calculation: 'Put y = 80 in (i): x − 80 = 20 ⇒ x = 100' },
      { stepNumber: 4, calculation: 'Answer: Room A = 100, Room B = 80' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q14
  {
    id: 'cgbse-g10-math-c2-ex2-q14',
    exerciseId: 'cgbse-g10-math-c2-ex2',
    batchNumber: 2,
    questionNumber: 28,
    shortLabel: '14',
    questionType: 'dual-input',
    questionText:
      'When the length of a rectangle is reduced by 5 units and its breadth is increased by 2 units, its area decreases by 80 square units. When its length is increased by 10 units and its breadth is reduced by 5 units, its area increases by 50 square units. Find the length and breadth of the rectangle.',
    givenItems: [
      { label: 'Condition 1', value: '(x − 5)(y + 2) = xy − 80', tone: 'blue' },
      { label: 'Condition 2', value: '(x + 10)(y − 5) = xy + 50', tone: 'indigo' },
    ],
    fieldA: {
      label: 'Length',
      placeholder: 'Enter length',
      expected: '40',
      unitSuffix: 'units',
      mode: 'numeric',
    },
    fieldB: {
      label: 'Breadth',
      placeholder: 'Enter breadth',
      expected: '30',
      unitSuffix: 'units',
      mode: 'numeric',
    },
    formulaHeading: 'Elimination Method',
    solutionWorking: [
      'Let length = x units and breadth = y units (Area = xy).',
      'Condition 1: (x − 5)(y + 2) = xy − 80 ⇒ 2x − 5y = −70  ...(i)',
      'Condition 2: (x + 10)(y − 5) = xy + 50 ⇒ −5x + 10y = 100  ...(ii)',
      '',
      'Multiply (i) by 5 and (ii) by 2, then add:',
      '(10x − 25y) + (−10x + 20y) = −350 + 200',
      '⇒ −5y = −150 ⇒ y = 30',
      '',
      'Put y = 30 in (i): 2x − 150 = −70 ⇒ 2x = 80 ⇒ x = 40',
      'Length = 40 units and Breadth = 30 units.',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: 'Eq (i): 2x − 5y = −70; Eq (ii): −5x + 10y = 100' },
      { stepNumber: 2, calculation: '5×(i) + 2×(ii): −5y = −150 ⇒ y = 30' },
      { stepNumber: 3, calculation: 'Put y = 30 in (i): 2x − 150 = −70 ⇒ x = 40' },
      { stepNumber: 4, calculation: 'Length = 40 units, Breadth = 30 units' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
];

/**
 * Verified CGBSE Class 10 Mathematics Chapter 2 Exercise 3 Textbook Questions (Q1–Q8, 16 questions)
 * Topic: Conditions for Solvability
 */
export const VERIFIED_LINEAR_EQ_EX3_QUESTIONS: InteractiveExerciseQuestion[] = [
  // Q1
  {
    id: 'cgbse-g10-math-c2-ex3-q1',
    exerciseId: 'cgbse-g10-math-c2-ex3',
    batchNumber: 1,
    questionNumber: 1,
    shortLabel: '1',
    questionType: 'dual-input',
    questionText:
      'Show that the system of equations 3x + 5y = 12 and 5x + 3y = 4 has a unique solution by finding the coefficient ratios a₁/a₂ and b₁/b₂.',
    givenItems: [
      { label: 'Equation 1', value: '3x + 5y = 12', tone: 'blue' },
      { label: 'Equation 2', value: '5x + 3y = 4', tone: 'indigo' },
    ],
    fieldA: {
      label: 'Ratio a₁/a₂',
      placeholder: 'Enter a₁/a₂',
      expected: '3/5',
      mode: 'numeric',
    },
    fieldB: {
      label: 'Ratio b₁/b₂',
      placeholder: 'Enter b₁/b₂',
      expected: '5/3',
      mode: 'numeric',
    },
    formulaHeading: 'Unique Solution Condition',
    solutionWorking: [
      'Comparing with a₁x + b₁y = c₁ and a₂x + b₂y = c₂:',
      'a₁ = 3, b₁ = 5, c₁ = 12',
      'a₂ = 5, b₂ = 3, c₂ = 4',
      '',
      'a₁/a₂ = 3/5  and  b₁/b₂ = 5/3',
      'Since a₁/a₂ ≠ b₁/b₂, the system has a unique solution.',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: 'a₁ = 3, b₁ = 5, c₁ = 12 and a₂ = 5, b₂ = 3, c₂ = 4' },
      { stepNumber: 2, calculation: 'a₁/a₂ = 3/5 and b₁/b₂ = 5/3' },
      { stepNumber: 3, calculation: '3/5 ≠ 5/3 ⇒ a₁/a₂ ≠ b₁/b₂ (Unique solution)' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q2
  {
    id: 'cgbse-g10-math-c2-ex3-q2',
    exerciseId: 'cgbse-g10-math-c2-ex3',
    batchNumber: 1,
    questionNumber: 2,
    shortLabel: '2',
    questionType: 'expression',
    questionText:
      'Show that the system of equations 2x - 3y = 5 and 6x - 9y = 15 has infinitely many solutions. Enter the common simplified ratio a₁/a₂ = b₁/b₂ = c₁/c₂.',
    givenItems: [
      { label: 'Equation 1', value: '2x − 3y = 5', tone: 'blue' },
      { label: 'Equation 2', value: '6x − 9y = 15', tone: 'indigo' },
    ],
    answerLabel: 'Common ratio',
    answerPlaceholder: 'Enter ratio',
    expectedAnswer: '1/3',
    inputHint: 'Accepts simplified or equivalent fraction (e.g., 1/3, 2/6)',
    formulaHeading: 'Infinitely Many Solutions Condition',
    solutionWorking: [
      'a₁ = 2, b₁ = −3, c₁ = 5',
      'a₂ = 6, b₂ = −9, c₂ = 15',
      '',
      'a₁/a₂ = 2/6 = 1/3',
      'b₁/b₂ = −3/−9 = 1/3',
      'c₁/c₂ = 5/15 = 1/3',
      '',
      'Since a₁/a₂ = b₁/b₂ = c₁/c₂ = 1/3, the system has infinitely many solutions.',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: 'a₁/a₂ = 2/6 = 1/3' },
      { stepNumber: 2, calculation: 'b₁/b₂ = −3/−9 = 1/3' },
      { stepNumber: 3, calculation: 'c₁/c₂ = 5/15 = 1/3' },
      { stepNumber: 4, calculation: 'Common ratio = 1/3 ⇒ Infinitely many solutions' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q3(i)
  {
    id: 'cgbse-g10-math-c2-ex3-q3-1',
    exerciseId: 'cgbse-g10-math-c2-ex3',
    batchNumber: 1,
    questionNumber: 3,
    shortLabel: '3(i)',
    questionType: 'expression',
    questionText:
      'Find the value of k for which the system 8x + 5y = 9 and kx + 10y = 15 has no solution.',
    givenItems: [
      { label: 'Equation 1', value: '8x + 5y = 9', tone: 'blue' },
      { label: 'Equation 2', value: 'kx + 10y = 15', tone: 'indigo' },
    ],
    answerLabel: 'Value of k',
    answerPlaceholder: 'Enter value of k',
    expectedAnswer: '16',
    formulaHeading: 'No Solution Condition',
    solutionWorking: [
      'For no solution: a₁/a₂ = b₁/b₂ ≠ c₁/c₂',
      'Here: 8/k = 5/10 ≠ 9/15',
      '',
      'From 8/k = 5/10 = 1/2:',
      '⇒ k = 16',
      '',
      'Check: 5/10 = 1/2 ≠ 9/15 = 3/5 (satisfied).',
      'Therefore, k = 16.',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: 'Condition: a₁/a₂ = b₁/b₂ ≠ c₁/c₂' },
      { stepNumber: 2, calculation: '8/k = 5/10 = 1/2 ⇒ k = 16' },
      { stepNumber: 3, calculation: 'Check: 5/10 = 1/2 ≠ 9/15 = 3/5' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q3(ii)
  {
    id: 'cgbse-g10-math-c2-ex3-q3-2',
    exerciseId: 'cgbse-g10-math-c2-ex3',
    batchNumber: 1,
    questionNumber: 4,
    shortLabel: '3(ii)',
    questionType: 'expression',
    questionText:
      'Find the value of k for which the system kx + 3y = 3 and 12x + ky = 6 has no solution.',
    givenItems: [
      { label: 'Equation 1', value: 'kx + 3y = 3', tone: 'blue' },
      { label: 'Equation 2', value: '12x + ky = 6', tone: 'indigo' },
    ],
    answerLabel: 'Value of k',
    answerPlaceholder: 'Enter value of k',
    expectedAnswer: '-6',
    formulaHeading: 'No Solution Condition',
    solutionWorking: [
      'For no solution: a₁/a₂ = b₁/b₂ ≠ c₁/c₂',
      'From k/12 = 3/k ⇒ k² = 36 ⇒ k = 6 or k = −6',
      '',
      'Check b₁/b₂ ≠ c₁/c₂ (3/k ≠ 3/6 = 1/2):',
      '• If k = 6: 6/12 = 3/6 = 3/6 = 1/2 (infinitely many solutions, rejected)',
      '• If k = −6: −6/12 = 3/−6 = −1/2 ≠ 3/6 = 1/2 (no solution, valid)',
      '',
      'Therefore, k = −6.',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: 'k/12 = 3/k ⇒ k² = 36 ⇒ k = 6 or −6' },
      { stepNumber: 2, calculation: 'Reject k = 6 (all three ratios equal 1/2)' },
      { stepNumber: 3, calculation: 'Accept k = −6 (−1/2 = −1/2 ≠ 1/2)' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q3(iii)
  {
    id: 'cgbse-g10-math-c2-ex3-q3-3',
    exerciseId: 'cgbse-g10-math-c2-ex3',
    batchNumber: 1,
    questionNumber: 5,
    shortLabel: '3(iii)',
    questionType: 'expression',
    questionText:
      'Find the value of k for which the system kx - 5y = 2 and 6x + 2y = 7 has no solution.',
    givenItems: [
      { label: 'Equation 1', value: 'kx − 5y = 2', tone: 'blue' },
      { label: 'Equation 2', value: '6x + 2y = 7', tone: 'indigo' },
    ],
    answerLabel: 'Value of k',
    answerPlaceholder: 'Enter value of k',
    expectedAnswer: '-15',
    formulaHeading: 'No Solution Condition',
    solutionWorking: [
      'For no solution: a₁/a₂ = b₁/b₂ ≠ c₁/c₂',
      'Here: k/6 = −5/2 ≠ 2/7',
      '',
      'From k/6 = −5/2:',
      '2k = −30 ⇒ k = −15',
      '',
      'Since −5/2 ≠ 2/7, k = −15 gives no solution.',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: 'Condition: k/6 = −5/2 ≠ 2/7' },
      { stepNumber: 2, calculation: '2k = −30 ⇒ k = −15' },
      { stepNumber: 3, calculation: 'Check: −5/2 ≠ 2/7 (satisfied)' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q4(i)
  {
    id: 'cgbse-g10-math-c2-ex3-q4-1',
    exerciseId: 'cgbse-g10-math-c2-ex3',
    batchNumber: 1,
    questionNumber: 6,
    shortLabel: '4(i)',
    questionType: 'mcq',
    questionText:
      'Find the condition on k so that the system kx + 2y = 5 and 3x + y = 1 has a unique solution.',
    options: [
      { id: 'opt-a', label: 'A', text: 'All real values of k except k = 6 (k ≠ 6)' },
      { id: 'opt-b', label: 'B', text: 'Only k = 6' },
      { id: 'opt-c', label: 'C', text: 'All real values of k except k = -6 (k ≠ -6)' },
      { id: 'opt-d', label: 'D', text: 'All real values of k' },
    ],
    correctOptionId: 'opt-a',
    explanation:
      'For a unique solution, a₁/a₂ ≠ b₁/b₂ ⇒ k/3 ≠ 2/1 ⇒ k ≠ 6. Thus the system has a unique solution for all real values of k except 6.',
    steps: [
      { stepNumber: 1, calculation: 'Condition for unique solution: a₁/a₂ ≠ b₁/b₂' },
      { stepNumber: 2, calculation: 'k/3 ≠ 2/1 ⇒ k ≠ 6' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q4(ii)
  {
    id: 'cgbse-g10-math-c2-ex3-q4-2',
    exerciseId: 'cgbse-g10-math-c2-ex3',
    batchNumber: 1,
    questionNumber: 7,
    shortLabel: '4(ii)',
    questionType: 'mcq',
    questionText:
      'Find the condition on k so that the system x - 2y = 3 and 3x + ky = 1 has a unique solution.',
    options: [
      { id: 'opt-a', label: 'A', text: 'All real values of k except k = -6 (k ≠ -6)' },
      { id: 'opt-b', label: 'B', text: 'All real values of k except k = 6 (k ≠ 6)' },
      { id: 'opt-c', label: 'C', text: 'Only k = -6' },
      { id: 'opt-d', label: 'D', text: 'All real values of k except k = -3/2' },
    ],
    correctOptionId: 'opt-a',
    explanation:
      'For a unique solution, a₁/a₂ ≠ b₁/b₂ ⇒ 1/3 ≠ -2/k ⇒ k ≠ -6. Thus the system has a unique solution for all real values of k except -6.',
    steps: [
      { stepNumber: 1, calculation: 'Condition for unique solution: a₁/a₂ ≠ b₁/b₂' },
      { stepNumber: 2, calculation: '1/3 ≠ −2/k ⇒ k ≠ −6' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q4(iii)
  {
    id: 'cgbse-g10-math-c2-ex3-q4-3',
    exerciseId: 'cgbse-g10-math-c2-ex3',
    batchNumber: 1,
    questionNumber: 8,
    shortLabel: '4(iii)',
    questionType: 'mcq',
    questionText:
      'Find the condition on k so that the system kx + 3y = k - 3 and 12x + ky = k has a unique solution.',
    options: [
      { id: 'opt-a', label: 'A', text: 'All real values of k except k = 6 and k = -6 (k ≠ ±6)' },
      { id: 'opt-b', label: 'B', text: 'All real values of k except k = 6 only' },
      { id: 'opt-c', label: 'C', text: 'Only k = 6 or k = -6' },
      { id: 'opt-d', label: 'D', text: 'All real values of k except k = 36' },
    ],
    correctOptionId: 'opt-a',
    explanation:
      'For a unique solution, a₁/a₂ ≠ b₁/b₂ ⇒ k/12 ≠ 3/k ⇒ k² ≠ 36 ⇒ k ≠ ±6.',
    steps: [
      { stepNumber: 1, calculation: 'Condition for unique solution: a₁/a₂ ≠ b₁/b₂' },
      { stepNumber: 2, calculation: 'k/12 ≠ 3/k ⇒ k² ≠ 36 ⇒ k ≠ ±6' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q4(iv)
  {
    id: 'cgbse-g10-math-c2-ex3-q4-4',
    exerciseId: 'cgbse-g10-math-c2-ex3',
    batchNumber: 1,
    questionNumber: 9,
    shortLabel: '4(iv)',
    questionType: 'mcq',
    questionText:
      'Find the condition on k so that the system 4x - 5y = k and 2x - 3y = 12 has a unique solution.',
    options: [
      { id: 'opt-a', label: 'A', text: 'All real values of k' },
      { id: 'opt-b', label: 'B', text: 'All real values of k except k = 24' },
      { id: 'opt-c', label: 'C', text: 'Only k = 24' },
      { id: 'opt-d', label: 'D', text: 'No real value of k' },
    ],
    correctOptionId: 'opt-a',
    explanation:
      'Here a₁/a₂ = 4/2 = 2 and b₁/b₂ = -5/-3 = 5/3. Since 2 ≠ 5/3 is always true independent of k, the system has a unique solution for all real values of k.',
    steps: [
      { stepNumber: 1, calculation: 'a₁/a₂ = 4/2 = 2 and b₁/b₂ = −5/−3 = 5/3' },
      { stepNumber: 2, calculation: '2 ≠ 5/3 holds for all real values of k' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q5(i)
  {
    id: 'cgbse-g10-math-c2-ex3-q5-1',
    exerciseId: 'cgbse-g10-math-c2-ex3',
    batchNumber: 1,
    questionNumber: 10,
    shortLabel: '5(i)',
    questionType: 'expression',
    questionText:
      'Find the value of k for which the system 2x + 3y = 7 and (k - 1)x + (k + 2)y = 3k has infinitely many solutions.',
    givenItems: [
      { label: 'Equation 1', value: '2x + 3y = 7', tone: 'blue' },
      { label: 'Equation 2', value: '(k − 1)x + (k + 2)y = 3k', tone: 'indigo' },
    ],
    answerLabel: 'Value of k',
    answerPlaceholder: 'Enter value of k',
    expectedAnswer: '7',
    formulaHeading: 'Infinitely Many Solutions Condition',
    solutionWorking: [
      'Condition: a₁/a₂ = b₁/b₂ = c₁/c₂',
      '2/(k − 1) = 3/(k + 2) = 7/(3k)',
      '',
      'From 2/(k − 1) = 3/(k + 2):',
      '2(k + 2) = 3(k − 1) ⇒ 2k + 4 = 3k − 3 ⇒ k = 7',
      '',
      'Checking other pairs:',
      '• 3(3k) = 7(k + 2) ⇒ 9k = 7k + 14 ⇒ 2k = 14 ⇒ k = 7',
      '• 6k = 7(k − 1) ⇒ k = 7',
      'All three ratios equal 1/3 at k = 7.',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: '2/(k − 1) = 3/(k + 2) = 7/(3k)' },
      { stepNumber: 2, calculation: '2k + 4 = 3k − 3 ⇒ k = 7' },
      { stepNumber: 3, calculation: 'Check: 3(3k) = 7(k + 2) ⇒ k = 7' },
      { stepNumber: 4, calculation: 'Check: 6k = 7(k − 1) ⇒ k = 7 (all ratios = 1/3)' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q5(ii)
  {
    id: 'cgbse-g10-math-c2-ex3-q5-2',
    exerciseId: 'cgbse-g10-math-c2-ex3',
    batchNumber: 1,
    questionNumber: 11,
    shortLabel: '5(ii)',
    questionType: 'expression',
    questionText:
      'Find the value of k for which the system kx + 2y - 4 = 0 and 5x - 3y + 6 = 0 has infinitely many solutions.',
    givenItems: [
      { label: 'Equation 1', value: 'kx + 2y − 4 = 0', tone: 'blue' },
      { label: 'Equation 2', value: '5x − 3y + 6 = 0', tone: 'indigo' },
    ],
    answerLabel: 'Value of k',
    answerPlaceholder: 'Enter value of k',
    expectedAnswer: '-10/3',
    inputHint: 'Enter fraction (e.g., -10/3)',
    formulaHeading: 'Infinitely Many Solutions Condition',
    solutionWorking: [
      'Rewrite as: kx + 2y = 4 and 5x − 3y = −6',
      'Condition: k/5 = 2/−3 = 4/−6',
      '',
      'Since 2/−3 = 4/−6 = −2/3:',
      'k/5 = −2/3 ⇒ k = −10/3',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: 'Rewrite: kx + 2y = 4 and 5x − 3y = −6' },
      { stepNumber: 2, calculation: 'Condition: k/5 = 2/−3 = 4/−6 = −2/3' },
      { stepNumber: 3, calculation: 'k/5 = −2/3 ⇒ k = −10/3' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q5(iii)
  {
    id: 'cgbse-g10-math-c2-ex3-q5-3',
    exerciseId: 'cgbse-g10-math-c2-ex3',
    batchNumber: 1,
    questionNumber: 12,
    shortLabel: '5(iii)',
    questionType: 'mcq',
    questionText:
      'Find the value of k for which the system 3x + ky = 7 and 2x - 5y = 1 has infinitely many solutions.',
    options: [
      { id: 'opt-a', label: 'A', text: 'No such value of k exists' },
      { id: 'opt-b', label: 'B', text: 'k = -15/2' },
      { id: 'opt-c', label: 'C', text: 'k = -35' },
      { id: 'opt-d', label: 'D', text: 'k = 15/2' },
    ],
    correctOptionId: 'opt-a',
    explanation:
      'Condition a₁/a₂ = b₁/b₂ = c₁/c₂ requires 3/2 = k/-5 = 7/1. Since 3/2 ≠ 7/1 (giving contradictory values k = -15/2 and k = -35), no value of k satisfies the condition.',
    steps: [
      { stepNumber: 1, calculation: 'Require 3/2 = k/−5 = 7/1' },
      { stepNumber: 2, calculation: '3/2 = k/−5 ⇒ k = −15/2; k/−5 = 7/1 ⇒ k = −35' },
      { stepNumber: 3, calculation: '3/2 ≠ 7/1 ⇒ No such value of k exists' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q5(iv)
  {
    id: 'cgbse-g10-math-c2-ex3-q5-4',
    exerciseId: 'cgbse-g10-math-c2-ex3',
    batchNumber: 1,
    questionNumber: 13,
    shortLabel: '5(iv)',
    questionType: 'mcq',
    questionText:
      'Find the value of k for which the system kx - 5y = 2 and 2x - 3y = 12 has infinitely many solutions.',
    options: [
      { id: 'opt-a', label: 'A', text: 'No such value of k exists' },
      { id: 'opt-b', label: 'B', text: 'k = 10/3' },
      { id: 'opt-c', label: 'C', text: 'k = 1/3' },
      { id: 'opt-d', label: 'D', text: 'k = 6' },
    ],
    correctOptionId: 'opt-a',
    explanation:
      'Condition a₁/a₂ = b₁/b₂ = c₁/c₂ requires k/2 = -5/-3 = 2/12, i.e., k/2 = 5/3 (k = 10/3) and k/2 = 1/6 (k = 1/3). Since 5/3 ≠ 1/6, no value of k exists.',
    steps: [
      { stepNumber: 1, calculation: 'Require k/2 = −5/−3 = 2/12' },
      { stepNumber: 2, calculation: 'k/2 = 5/3 ⇒ k = 10/3; k/2 = 1/6 ⇒ k = 1/3' },
      { stepNumber: 3, calculation: '5/3 ≠ 1/6 ⇒ No such value of k exists' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q6
  {
    id: 'cgbse-g10-math-c2-ex3-q6',
    exerciseId: 'cgbse-g10-math-c2-ex3',
    batchNumber: 1,
    questionNumber: 14,
    shortLabel: '6',
    questionType: 'expression',
    questionText:
      'If x = 2 and y = 4, find the value of p in the equation 7x - 4y = p.',
    givenItems: [
      { label: 'Equation', value: '7x − 4y = p', tone: 'blue' },
      { label: 'Given values', value: 'x = 2, y = 4', tone: 'indigo' },
    ],
    answerLabel: 'Value of p',
    answerPlaceholder: 'Enter value of p',
    expectedAnswer: '-2',
    formulaHeading: 'Direct Substitution',
    solutionWorking: [
      'Substitute x = 2 and y = 4 into 7x − 4y = p:',
      '7(2) − 4(4) = p',
      '⇒ 14 − 16 = p',
      '⇒ p = −2',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: '7(2) − 4(4) = p' },
      { stepNumber: 2, calculation: '14 − 16 = p' },
      { stepNumber: 3, calculation: 'p = −2' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q7
  {
    id: 'cgbse-g10-math-c2-ex3-q7',
    exerciseId: 'cgbse-g10-math-c2-ex3',
    batchNumber: 1,
    questionNumber: 15,
    shortLabel: '7',
    questionType: 'expression',
    questionText:
      'Find the value of k if the straight line 2x - ky = 9 passes through the point (1, -1).',
    givenItems: [
      { label: 'Line equation', value: '2x − ky = 9', tone: 'blue' },
      { label: 'Point', value: '(1, −1)', tone: 'indigo' },
    ],
    answerLabel: 'Value of k',
    answerPlaceholder: 'Enter value of k',
    expectedAnswer: '7',
    formulaHeading: 'Point-on-Line Substitution',
    solutionWorking: [
      'Since the line passes through (1, −1), substitute x = 1, y = −1:',
      '2(1) − k(−1) = 9',
      '⇒ 2 + k = 9',
      '⇒ k = 7',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: 'Put x = 1, y = −1 in 2x − ky = 9' },
      { stepNumber: 2, calculation: '2(1) − k(−1) = 9 ⇒ 2 + k = 9' },
      { stepNumber: 3, calculation: 'k = 7' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q8
  {
    id: 'cgbse-g10-math-c2-ex3-q8',
    exerciseId: 'cgbse-g10-math-c2-ex3',
    batchNumber: 1,
    questionNumber: 16,
    shortLabel: '8',
    questionType: 'dual-input',
    questionText:
      'Check whether the system 4x + 7y = 18 and 2x + y = 4 has a unique solution, no solution, or infinitely many solutions. Since it has a unique solution, find the values of x and y.',
    givenItems: [
      { label: 'Equation 1', value: '4x + 7y = 18', tone: 'blue' },
      { label: 'Equation 2', value: '2x + y = 4', tone: 'indigo' },
    ],
    fieldA: {
      label: 'Value of x',
      placeholder: 'Enter x',
      expected: '1',
      mode: 'numeric',
    },
    fieldB: {
      label: 'Value of y',
      placeholder: 'Enter y',
      expected: '2',
      mode: 'numeric',
    },
    formulaHeading: 'Cross-Multiplication / Substitution',
    solutionWorking: [
      'Compare ratios: a₁/a₂ = 4/2 = 2 and b₁/b₂ = 7/1 = 7',
      'Since a₁/a₂ ≠ b₁/b₂, the system has a unique solution.',
      '',
      'Rewrite as 4x + 7y − 18 = 0 and 2x + y − 4 = 0:',
      'By cross-multiplication:',
      'x / (7(−4) − 1(−18)) = y / ((−18)(2) − (−4)(4)) = 1 / (4(1) − 2(7))',
      '⇒ x / (−28 + 18) = y / (−36 + 16) = 1 / (4 − 14)',
      '⇒ x / (−10) = y / (−20) = 1 / (−10)',
      '⇒ x = 1 and y = 2',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: 'a₁/a₂ = 4/2 = 2 ≠ b₁/b₂ = 7/1 = 7 (Unique solution)' },
      { stepNumber: 2, calculation: 'x/(−28 + 18) = y/(−36 + 16) = 1/(4 − 14)' },
      { stepNumber: 3, calculation: 'x/(−10) = y/(−20) = 1/(−10)' },
      { stepNumber: 4, calculation: 'x = 1 and y = 2' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
];
