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
