/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {
  InteractiveExerciseQuestion,
  PolynomialExerciseInfo,
} from './cgbseClass10MathPolynomialsData';

export const COORD_GEOM_CHAPTER_ID = 'cgbse-g10-math-c6';

export const COORD_GEOM_STORAGE_KEY_PREFIX =
  'nieve_cgbse_g10_math_coord_geom_questions_';

export const COORD_GEOM_EXERCISES: PolynomialExerciseInfo[] = [
  {
    id: 'cgbse-g10-math-c6-ex1',
    exerciseNumber: 1,
    title: 'Exercise 1: Cartesian Plane, Quadrants & Coordinates',
    description:
      'Identifying quadrants, axes, origin properties, and comparing coordinates of plotted points.',
  },
  {
    id: 'cgbse-g10-math-c6-ex2',
    exerciseNumber: 2,
    title: 'Exercise 2: Distance Formula & Equidistant Points',
    description:
      'Finding distances between points, distance from the origin, and equidistant point conditions.',
  },
  {
    id: 'cgbse-g10-math-c6-ex3',
    exerciseNumber: 3,
    title: 'Exercise 3: Slope & Equation of a Straight Line',
    description:
      'Finding slope of segments and lines, slope-intercept form, and equations of straight lines.',
  },
];

/**
 * Verified CGBSE Class 10 Mathematics Chapter 6 Exercise 1 Questions (16 Qs)
 * Topic: Cartesian Plane, Quadrants & Coordinates
 */
export const VERIFIED_COORD_GEOM_EX1_QUESTIONS: InteractiveExerciseQuestion[] = [
  // Q1(i)
  {
    id: 'cgbse-g10-math-c6-ex1-q1-1',
    exerciseId: 'cgbse-g10-math-c6-ex1',
    batchNumber: 1,
    questionNumber: 1,
    shortLabel: '1(i)',
    questionType: 'mcq',
    questionText: 'In which quadrant does the point (3, 4) lie?',
    options: [
      { id: 'opt-a', label: 'A', text: 'First Quadrant (I)' },
      { id: 'opt-b', label: 'B', text: 'Second Quadrant (II)' },
      { id: 'opt-c', label: 'C', text: 'Third Quadrant (III)' },
      { id: 'opt-d', label: 'D', text: 'Fourth Quadrant (IV)' },
    ],
    correctOptionId: 'opt-a',
    explanation: 'Both x = 3 > 0 and y = 4 > 0 (+, +), so (3, 4) lies in the First Quadrant (I).',
    steps: [
      { stepNumber: 1, calculation: 'Signs of (3, 4): x is positive (+), y is positive (+)' },
      { stepNumber: 2, calculation: '(+, +) corresponds to the First Quadrant (I)' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q1(ii)
  {
    id: 'cgbse-g10-math-c6-ex1-q1-2',
    exerciseId: 'cgbse-g10-math-c6-ex1',
    batchNumber: 1,
    questionNumber: 2,
    shortLabel: '1(ii)',
    questionType: 'mcq',
    questionText: 'In which quadrant does the point (-5, 6) lie?',
    options: [
      { id: 'opt-a', label: 'A', text: 'First Quadrant (I)' },
      { id: 'opt-b', label: 'B', text: 'Second Quadrant (II)' },
      { id: 'opt-c', label: 'C', text: 'Third Quadrant (III)' },
      { id: 'opt-d', label: 'D', text: 'Fourth Quadrant (IV)' },
    ],
    correctOptionId: 'opt-b',
    explanation: 'Here x = -5 < 0 and y = 6 > 0 (-, +), so (-5, 6) lies in the Second Quadrant (II).',
    steps: [
      { stepNumber: 1, calculation: 'Signs of (-5, 6): x is negative (-), y is positive (+)' },
      { stepNumber: 2, calculation: '(-, +) corresponds to the Second Quadrant (II)' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q1(iii)
  {
    id: 'cgbse-g10-math-c6-ex1-q1-3',
    exerciseId: 'cgbse-g10-math-c6-ex1',
    batchNumber: 1,
    questionNumber: 3,
    shortLabel: '1(iii)',
    questionType: 'mcq',
    questionText: 'In which quadrant does the point (-2, -1) lie?',
    options: [
      { id: 'opt-a', label: 'A', text: 'First Quadrant (I)' },
      { id: 'opt-b', label: 'B', text: 'Second Quadrant (II)' },
      { id: 'opt-c', label: 'C', text: 'Third Quadrant (III)' },
      { id: 'opt-d', label: 'D', text: 'Fourth Quadrant (IV)' },
    ],
    correctOptionId: 'opt-c',
    explanation: 'Both x = -2 < 0 and y = -1 < 0 (-, -), so (-2, -1) lies in the Third Quadrant (III).',
    steps: [
      { stepNumber: 1, calculation: 'Signs of (-2, -1): x is negative (-), y is negative (-)' },
      { stepNumber: 2, calculation: '(-, -) corresponds to the Third Quadrant (III)' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q1(iv)
  {
    id: 'cgbse-g10-math-c6-ex1-q1-4',
    exerciseId: 'cgbse-g10-math-c6-ex1',
    batchNumber: 1,
    questionNumber: 4,
    shortLabel: '1(iv)',
    questionType: 'mcq',
    questionText: 'In which quadrant does the point (2.5, -7) lie?',
    options: [
      { id: 'opt-a', label: 'A', text: 'First Quadrant (I)' },
      { id: 'opt-b', label: 'B', text: 'Second Quadrant (II)' },
      { id: 'opt-c', label: 'C', text: 'Third Quadrant (III)' },
      { id: 'opt-d', label: 'D', text: 'Fourth Quadrant (IV)' },
    ],
    correctOptionId: 'opt-d',
    explanation: 'Here x = 2.5 > 0 and y = -7 < 0 (+, -), so (2.5, -7) lies in the Fourth Quadrant (IV).',
    steps: [
      { stepNumber: 1, calculation: 'Signs of (2.5, -7): x is positive (+), y is negative (-)' },
      { stepNumber: 2, calculation: '(+, -) corresponds to the Fourth Quadrant (IV)' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q2(i)
  {
    id: 'cgbse-g10-math-c6-ex1-q2-1',
    exerciseId: 'cgbse-g10-math-c6-ex1',
    batchNumber: 2,
    questionNumber: 5,
    shortLabel: '2(i)',
    questionType: 'mcq',
    questionText: 'On which axis does the point (0, 5) lie?',
    options: [
      { id: 'opt-a', label: 'A', text: 'y-axis' },
      { id: 'opt-b', label: 'B', text: 'x-axis' },
      { id: 'opt-c', label: 'C', text: 'Origin' },
      { id: 'opt-d', label: 'D', text: 'First Quadrant (I)' },
    ],
    correctOptionId: 'opt-a',
    explanation: 'Since the x-coordinate is 0 and y = 5 ≠ 0, the point (0, 5) lies on the y-axis.',
    steps: [
      { stepNumber: 1, calculation: 'Points of the form (0, y) with y ≠ 0 lie on the y-axis' },
      { stepNumber: 2, calculation: 'For (0, 5), x = 0 ⇒ it lies on the y-axis' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q2(ii)
  {
    id: 'cgbse-g10-math-c6-ex1-q2-2',
    exerciseId: 'cgbse-g10-math-c6-ex1',
    batchNumber: 2,
    questionNumber: 6,
    shortLabel: '2(ii)',
    questionType: 'mcq',
    questionText: 'On which axis does the point (-6, 0) lie?',
    options: [
      { id: 'opt-a', label: 'A', text: 'x-axis' },
      { id: 'opt-b', label: 'B', text: 'y-axis' },
      { id: 'opt-c', label: 'C', text: 'Second Quadrant (II)' },
      { id: 'opt-d', label: 'D', text: 'Third Quadrant (III)' },
    ],
    correctOptionId: 'opt-a',
    explanation: 'Since the y-coordinate is 0 and x = -6 ≠ 0, the point (-6, 0) lies on the x-axis.',
    steps: [
      { stepNumber: 1, calculation: 'Points of the form (x, 0) with x ≠ 0 lie on the x-axis' },
      { stepNumber: 2, calculation: 'For (-6, 0), y = 0 ⇒ it lies on the x-axis' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q2(iii)
  {
    id: 'cgbse-g10-math-c6-ex1-q2-3',
    exerciseId: 'cgbse-g10-math-c6-ex1',
    batchNumber: 2,
    questionNumber: 7,
    shortLabel: '2(iii)',
    questionType: 'mcq',
    questionText: 'On which axis does the point (-3, 0) lie?',
    options: [
      { id: 'opt-a', label: 'A', text: 'x-axis' },
      { id: 'opt-b', label: 'B', text: 'y-axis' },
      { id: 'opt-c', label: 'C', text: 'Second Quadrant (II)' },
      { id: 'opt-d', label: 'D', text: 'Origin' },
    ],
    correctOptionId: 'opt-a',
    explanation: 'Since the y-coordinate is 0 and x = -3 ≠ 0, the point (-3, 0) lies on the x-axis.',
    steps: [
      { stepNumber: 1, calculation: 'Points of the form (x, 0) with x ≠ 0 lie on the x-axis' },
      { stepNumber: 2, calculation: 'For (-3, 0), y = 0 ⇒ it lies on the x-axis' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q2(iv)
  {
    id: 'cgbse-g10-math-c6-ex1-q2-4',
    exerciseId: 'cgbse-g10-math-c6-ex1',
    batchNumber: 2,
    questionNumber: 8,
    shortLabel: '2(iv)',
    questionType: 'mcq',
    questionText: 'On which axis does the point (0, -3.5) lie?',
    options: [
      { id: 'opt-a', label: 'A', text: 'y-axis' },
      { id: 'opt-b', label: 'B', text: 'x-axis' },
      { id: 'opt-c', label: 'C', text: 'Third Quadrant (III)' },
      { id: 'opt-d', label: 'D', text: 'Fourth Quadrant (IV)' },
    ],
    correctOptionId: 'opt-a',
    explanation: 'Since the x-coordinate is 0 and y = -3.5 ≠ 0, the point (0, -3.5) lies on the y-axis.',
    steps: [
      { stepNumber: 1, calculation: 'Points of the form (0, y) with y ≠ 0 lie on the y-axis' },
      { stepNumber: 2, calculation: 'For (0, -3.5), x = 0 ⇒ it lies on the y-axis' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q3(i)
  {
    id: 'cgbse-g10-math-c6-ex1-q3-1',
    exerciseId: 'cgbse-g10-math-c6-ex1',
    batchNumber: 3,
    questionNumber: 9,
    shortLabel: '3(i)',
    questionType: 'mcq',
    questionText: 'Fill in the blank: Point P(-4, -7) lies in the ____ quadrant.',
    options: [
      { id: 'opt-a', label: 'A', text: 'Third (III)' },
      { id: 'opt-b', label: 'B', text: 'First (I)' },
      { id: 'opt-c', label: 'C', text: 'Second (II)' },
      { id: 'opt-d', label: 'D', text: 'Fourth (IV)' },
    ],
    correctOptionId: 'opt-a',
    explanation: 'Both coordinates of P(-4, -7) are negative (-, -), so it lies in the Third (III) quadrant.',
    steps: [
      { stepNumber: 1, calculation: 'x = -4 < 0 and y = -7 < 0 ⇒ signs (-, -)' },
      { stepNumber: 2, calculation: 'Therefore, P(-4, -7) lies in the Third (III) quadrant' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q3(ii)
  {
    id: 'cgbse-g10-math-c6-ex1-q3-2',
    exerciseId: 'cgbse-g10-math-c6-ex1',
    batchNumber: 3,
    questionNumber: 10,
    shortLabel: '3(ii)',
    questionType: 'expression',
    questionText: 'Fill in the blank: The y-coordinate of any point lying on the x-axis is ____.',
    givenItems: [{ label: 'Location', value: 'x-axis', tone: 'blue' }],
    answerLabel: 'y-coordinate',
    answerPlaceholder: 'Enter value',
    expectedAnswer: '0',
    formulaHeading: 'Equation of the x-axis: y = 0',
    solutionWorking: 'Every point on the x-axis has coordinates (x, 0), so its y-coordinate is 0.',
    steps: [
      { stepNumber: 1, calculation: 'General point on the x-axis is (x, 0)' },
      { stepNumber: 2, calculation: 'Hence, the y-coordinate is 0' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q3(iii)
  {
    id: 'cgbse-g10-math-c6-ex1-q3-3',
    exerciseId: 'cgbse-g10-math-c6-ex1',
    batchNumber: 3,
    questionNumber: 11,
    shortLabel: '3(iii)',
    questionType: 'mcq',
    questionText: 'Fill in the blank: On the coordinate plane, both axes are ____ to each other.',
    options: [
      { id: 'opt-a', label: 'A', text: 'Perpendicular' },
      { id: 'opt-b', label: 'B', text: 'Parallel' },
      { id: 'opt-c', label: 'C', text: 'Coincident' },
      { id: 'opt-d', label: 'D', text: 'Skew' },
    ],
    correctOptionId: 'opt-a',
    explanation: 'The x-axis and y-axis intersect at the origin at a right angle (90°), so they are perpendicular to each other.',
    steps: [
      { stepNumber: 1, calculation: 'Angle between x-axis and y-axis = 90°' },
      { stepNumber: 2, calculation: 'Lines meeting at 90° are perpendicular' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q3(iv)
  {
    id: 'cgbse-g10-math-c6-ex1-q3-4',
    exerciseId: 'cgbse-g10-math-c6-ex1',
    batchNumber: 3,
    questionNumber: 12,
    shortLabel: '3(iv)',
    questionType: 'expression',
    questionText: 'Fill in the blank: The x-coordinate of any point lying on the y-axis is ____.',
    givenItems: [{ label: 'Location', value: 'y-axis', tone: 'blue' }],
    answerLabel: 'x-coordinate',
    answerPlaceholder: 'Enter value',
    expectedAnswer: '0',
    formulaHeading: 'Equation of the y-axis: x = 0',
    solutionWorking: 'Every point on the y-axis has coordinates (0, y), so its x-coordinate is 0.',
    steps: [
      { stepNumber: 1, calculation: 'General point on the y-axis is (0, y)' },
      { stepNumber: 2, calculation: 'Hence, the x-coordinate is 0' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q3(v)
  {
    id: 'cgbse-g10-math-c6-ex1-q3-5',
    exerciseId: 'cgbse-g10-math-c6-ex1',
    batchNumber: 3,
    questionNumber: 13,
    shortLabel: '3(v)',
    questionType: 'mcq',
    questionText: 'Fill in the blank: The coordinates of the origin are ____.',
    options: [
      { id: 'opt-a', label: 'A', text: '(0, 0)' },
      { id: 'opt-b', label: 'B', text: '(1, 0)' },
      { id: 'opt-c', label: 'C', text: '(0, 1)' },
      { id: 'opt-d', label: 'D', text: '(1, 1)' },
    ],
    correctOptionId: 'opt-a',
    explanation: 'The origin is the intersection of the x-axis (y = 0) and y-axis (x = 0), so its coordinates are (0, 0).',
    steps: [
      { stepNumber: 1, calculation: 'Intersection of x = 0 and y = 0 gives (0, 0)' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q4(a)
  {
    id: 'cgbse-g10-math-c6-ex1-q4-1',
    exerciseId: 'cgbse-g10-math-c6-ex1',
    batchNumber: 4,
    questionNumber: 14,
    shortLabel: '4(a)',
    questionType: 'mcq',
    questionText:
      'Given the plotted points B(3, 6), C(5, 5), D(3, 3), E(-4, 6), F(-3, 1), G(-5, 5), H(1, -6), P(3, -2), Q(-2, -2), R(-5, -5), S(5, -5), identify all groups of points having the same x-coordinate.',
    options: [
      {
        id: 'opt-a',
        label: 'A',
        text: '{B, D, P} (x = 3); {G, R} (x = -5); {C, S} (x = 5)',
      },
      {
        id: 'opt-b',
        label: 'B',
        text: '{B, E} (x = 6); {C, G} (x = 5); {P, Q} (x = -2); {R, S} (x = -5)',
      },
      {
        id: 'opt-c',
        label: 'C',
        text: '{B, D} (x = 3); {G, R} (x = -5); {C, S} (x = 5)',
      },
      {
        id: 'opt-d',
        label: 'D',
        text: '{B, D, P} (x = 3); {E, F} (x = -4); {C, S} (x = 5)',
      },
    ],
    correctOptionId: 'opt-a',
    explanation:
      'Grouping by x-coordinate: B(3, 6), D(3, 3), P(3, -2) share x = 3; G(-5, 5), R(-5, -5) share x = -5; C(5, 5), S(5, -5) share x = 5. All other x-coordinates are unique.',
    steps: [
      { stepNumber: 1, calculation: 'x = 3: B(3, 6), D(3, 3), P(3, -2)' },
      { stepNumber: 2, calculation: 'x = -5: G(-5, 5), R(-5, -5)' },
      { stepNumber: 3, calculation: 'x = 5: C(5, 5), S(5, -5)' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q4(b)
  {
    id: 'cgbse-g10-math-c6-ex1-q4-2',
    exerciseId: 'cgbse-g10-math-c6-ex1',
    batchNumber: 4,
    questionNumber: 15,
    shortLabel: '4(b)',
    questionType: 'mcq',
    questionText:
      'Given the plotted points B(3, 6), C(5, 5), D(3, 3), E(-4, 6), F(-3, 1), G(-5, 5), H(1, -6), P(3, -2), Q(-2, -2), R(-5, -5), S(5, -5), identify all pairs of points having the same y-coordinate.',
    options: [
      {
        id: 'opt-a',
        label: 'A',
        text: '{B, E} (y = 6); {C, G} (y = 5); {P, Q} (y = -2); {R, S} (y = -5)',
      },
      {
        id: 'opt-b',
        label: 'B',
        text: '{B, D, P} (y = 3); {G, R} (y = -5); {C, S} (y = 5)',
      },
      {
        id: 'opt-c',
        label: 'C',
        text: '{B, E} (y = 6); {C, G} (y = 5); {R, S} (y = -5)',
      },
      {
        id: 'opt-d',
        label: 'D',
        text: '{B, E} (y = 6); {C, D} (y = 5); {P, Q} (y = -2); {H, R} (y = -6)',
      },
    ],
    correctOptionId: 'opt-a',
    explanation:
      'Grouping by y-coordinate: B & E have y = 6; C & G have y = 5; P & Q have y = -2; R & S have y = -5.',
    steps: [
      { stepNumber: 1, calculation: 'y = 6: B(3, 6), E(-4, 6)' },
      { stepNumber: 2, calculation: 'y = 5: C(5, 5), G(-5, 5)' },
      { stepNumber: 3, calculation: 'y = -2: P(3, -2), Q(-2, -2)' },
      { stepNumber: 4, calculation: 'y = -5: R(-5, -5), S(5, -5)' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q4(c)
  {
    id: 'cgbse-g10-math-c6-ex1-q4-3',
    exerciseId: 'cgbse-g10-math-c6-ex1',
    batchNumber: 4,
    questionNumber: 16,
    shortLabel: '4(c)',
    questionType: 'mcq',
    questionText:
      'Given the plotted points B(3, 6), C(5, 5), D(3, 3), E(-4, 6), F(-3, 1), G(-5, 5), H(1, -6), P(3, -2), Q(-2, -2), R(-5, -5), S(5, -5), identify all points whose x-coordinate and y-coordinate are equal (x = y).',
    options: [
      {
        id: 'opt-a',
        label: 'A',
        text: 'D(3, 3), C(5, 5), Q(-2, -2), R(-5, -5)',
      },
      {
        id: 'opt-b',
        label: 'B',
        text: 'D(3, 3), C(5, 5), Q(-3, -3), R(-5, -5)',
      },
      {
        id: 'opt-c',
        label: 'C',
        text: 'C(5, 5), G(-5, 5), S(5, -5), R(-5, -5)',
      },
      {
        id: 'opt-d',
        label: 'D',
        text: 'D(3, 3), C(5, 5), R(-5, -5)',
      },
    ],
    correctOptionId: 'opt-a',
    explanation:
      'Checking x = y for each plotted point gives D(3, 3), C(5, 5), Q(-2, -2), and R(-5, -5). Points like G(-5, 5) and S(5, -5) have opposite signs (x = -y).',
    steps: [
      { stepNumber: 1, calculation: 'Check x = y: D(3, 3) ✓, C(5, 5) ✓' },
      { stepNumber: 2, calculation: 'Check negative coordinates: Q(-2, -2) ✓, R(-5, -5) ✓' },
      { stepNumber: 3, calculation: 'Answer: D(3, 3), C(5, 5), Q(-2, -2), R(-5, -5)' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
];

/**
 * Verified CGBSE Class 10 Mathematics Chapter 6 Exercise 2 Questions (6 Qs)
 * Topic: Distance Formula & Equidistant Points
 */
export const VERIFIED_COORD_GEOM_EX2_QUESTIONS: InteractiveExerciseQuestion[] = [
  // Q1
  {
    id: 'cgbse-g10-math-c6-ex2-q1',
    exerciseId: 'cgbse-g10-math-c6-ex2',
    batchNumber: 1,
    questionNumber: 1,
    shortLabel: '1',
    questionType: 'mcq',
    questionText:
      'From the graph with points P(2, 0), Q(-1, 3), and R(3, 2), find the distances PQ and PR.',
    options: [
      { id: 'opt-a', label: 'A', text: 'PQ = 3√2 units, PR = √5 units' },
      { id: 'opt-b', label: 'B', text: 'PQ = √10 units, PR = √5 units' },
      { id: 'opt-c', label: 'C', text: 'PQ = 3√2 units, PR = √13 units' },
      { id: 'opt-d', label: 'D', text: 'PQ = 2√3 units, PR = 5 units' },
    ],
    correctOptionId: 'opt-a',
    explanation:
      'Using d = √[(x₂ - x₁)² + (y₂ - y₁)²]: PQ = √[(-1 - 2)² + (3 - 0)²] = √18 = 3√2 units, and PR = √[(3 - 2)² + (2 - 0)²] = √5 units.',
    steps: [
      { stepNumber: 1, calculation: 'PQ = √[(-1 - 2)² + (3 - 0)²] = √(9 + 9) = √18 = 3√2 units' },
      { stepNumber: 2, calculation: 'PR = √[(3 - 2)² + (2 - 0)²] = √(1 + 4) = √5 units' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q2
  {
    id: 'cgbse-g10-math-c6-ex2-q2',
    exerciseId: 'cgbse-g10-math-c6-ex2',
    batchNumber: 1,
    questionNumber: 2,
    shortLabel: '2',
    questionType: 'mcq',
    questionText:
      'From the graph with points A(3, -2), B(6, -2), and C(3, -4), find the distances AC, AB, and BC.',
    options: [
      { id: 'opt-a', label: 'A', text: 'AC = 2 units, AB = 3 units, BC = √13 units' },
      { id: 'opt-b', label: 'B', text: 'AC = 3 units, AB = 2 units, BC = √13 units' },
      { id: 'opt-c', label: 'C', text: 'AC = 2 units, AB = 3 units, BC = 5 units' },
      { id: 'opt-d', label: 'D', text: 'AC = 4 units, AB = 3 units, BC = 5 units' },
    ],
    correctOptionId: 'opt-a',
    explanation:
      'AC = √[(3 - 3)² + (-4 + 2)²] = 2 units, AB = √[(6 - 3)² + (-2 + 2)²] = 3 units, and BC = √[(3 - 6)² + (-4 + 2)²] = √(9 + 4) = √13 units.',
    steps: [
      { stepNumber: 1, calculation: 'AC = √[0² + (-2)²] = √4 = 2 units' },
      { stepNumber: 2, calculation: 'AB = √[3² + 0²] = √9 = 3 units' },
      { stepNumber: 3, calculation: 'BC = √[(-3)² + (-2)²] = √(9 + 4) = √13 units' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q3
  {
    id: 'cgbse-g10-math-c6-ex2-q3',
    exerciseId: 'cgbse-g10-math-c6-ex2',
    batchNumber: 1,
    questionNumber: 3,
    shortLabel: '3',
    questionType: 'expression',
    questionText: 'Find the distance of the point (3, 4) from the origin (0, 0).',
    givenItems: [
      { label: 'Point', value: '(3, 4)', tone: 'blue' },
      { label: 'Origin', value: '(0, 0)', tone: 'indigo' },
    ],
    answerLabel: 'Distance (units)',
    answerPlaceholder: 'Enter distance',
    expectedAnswer: '5',
    unitSuffix: 'units',
    formulaHeading: 'Distance from Origin = √(x² + y²)',
    solutionWorking: ['d = √(3² + 4²) = √(9 + 16) = √25 = 5 units'].join('\n'),
    steps: [
      { stepNumber: 1, calculation: 'd = √(3² + 4²) = √(9 + 16)' },
      { stepNumber: 2, calculation: 'd = √25 = 5 units' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q4
  {
    id: 'cgbse-g10-math-c6-ex2-q4',
    exerciseId: 'cgbse-g10-math-c6-ex2',
    batchNumber: 1,
    questionNumber: 4,
    shortLabel: '4',
    questionType: 'expression',
    questionText:
      'Point P(0, y) lies on the y-axis and is equidistant (PA = PB) from A(2, 0) and B(-2, 4). Find the value of y.',
    givenItems: [
      { label: 'Point P', value: '(0, y)', tone: 'blue' },
      { label: 'A', value: '(2, 0)', tone: 'indigo' },
      { label: 'B', value: '(-2, 4)', tone: 'amber' },
    ],
    answerLabel: 'Value of y',
    answerPlaceholder: 'Enter value of y',
    expectedAnswer: '2',
    formulaHeading: 'PA² = PB²',
    solutionWorking: [
      '(0 - 2)² + (y - 0)² = (0 + 2)² + (y - 4)²',
      '4 + y² = 4 + y² - 8y + 16',
      '8y = 16 ⇒ y = 2',
      'Therefore, the required point is P(0, 2).',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: '4 + y² = 4 + (y - 4)²' },
      { stepNumber: 2, calculation: 'y² = y² - 8y + 16 ⇒ 8y = 16 ⇒ y = 2' },
      { stepNumber: 3, calculation: 'Equidistant point on y-axis is P(0, 2)' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q5
  {
    id: 'cgbse-g10-math-c6-ex2-q5',
    exerciseId: 'cgbse-g10-math-c6-ex2',
    batchNumber: 1,
    questionNumber: 5,
    shortLabel: '5',
    questionType: 'expression',
    questionText:
      'Point P(0, y) lies on the y-axis and is equidistant from A(5, -2) and B(3, 4). Find the value of y.',
    givenItems: [
      { label: 'Point P', value: '(0, y)', tone: 'blue' },
      { label: 'A', value: '(5, -2)', tone: 'indigo' },
      { label: 'B', value: '(3, 4)', tone: 'amber' },
    ],
    answerLabel: 'Value of y',
    answerPlaceholder: 'Enter value of y',
    expectedAnswer: '-1/3',
    formulaHeading: 'PA² = PB²',
    solutionWorking: [
      '(0 - 5)² + (y + 2)² = (0 - 3)² + (y - 4)²',
      '25 + y² + 4y + 4 = 9 + y² - 8y + 16',
      '29 + 4y = 25 - 8y',
      '12y = -4 ⇒ y = -1/3',
      'Therefore, the required point is P(0, -1/3).',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: '25 + (y + 2)² = 9 + (y - 4)²' },
      { stepNumber: 2, calculation: '29 + 4y = 25 - 8y ⇒ 12y = -4' },
      { stepNumber: 3, calculation: 'y = -1/3 ⇒ required point is P(0, -1/3)' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q6
  {
    id: 'cgbse-g10-math-c6-ex2-q6',
    exerciseId: 'cgbse-g10-math-c6-ex2',
    batchNumber: 1,
    questionNumber: 6,
    shortLabel: '6',
    questionType: 'mcq',
    questionText:
      'Find the relation between x and y such that the point (x, y) is equidistant from (7, 1) and (3, 5).',
    options: [
      { id: 'opt-a', label: 'A', text: 'x - y - 2 = 0' },
      { id: 'opt-b', label: 'B', text: 'x + y - 2 = 0' },
      { id: 'opt-c', label: 'C', text: 'x - y + 2 = 0' },
      { id: 'opt-d', label: 'D', text: '2x - y - 4 = 0' },
    ],
    correctOptionId: 'opt-a',
    explanation:
      'Equating squared distances: (x - 7)² + (y - 1)² = (x - 3)² + (y - 5)² simplifies to -8x + 8y + 16 = 0, or x - y - 2 = 0.',
    steps: [
      { stepNumber: 1, calculation: '(x - 7)² + (y - 1)² = (x - 3)² + (y - 5)²' },
      { stepNumber: 2, calculation: '-14x - 2y + 50 = -6x - 10y + 34' },
      { stepNumber: 3, calculation: '-8x + 8y + 16 = 0 ⇒ divide by -8 ⇒ x - y - 2 = 0' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
];

/**
 * Verified CGBSE Class 10 Mathematics Chapter 6 Exercise 3 Questions (14 Qs)
 * Topic: Slope & Equation of a Straight Line
 */
export const VERIFIED_COORD_GEOM_EX3_QUESTIONS: InteractiveExerciseQuestion[] = [
  // Q1(i)
  {
    id: 'cgbse-g10-math-c6-ex3-q1-1',
    exerciseId: 'cgbse-g10-math-c6-ex3',
    batchNumber: 1,
    questionNumber: 1,
    shortLabel: '1(i)',
    questionType: 'expression',
    questionText: 'Find the slope of the line segment AB joining A(1, 5) and B(3, 7).',
    givenItems: [
      { label: 'A', value: '(1, 5)', tone: 'blue' },
      { label: 'B', value: '(3, 7)', tone: 'indigo' },
    ],
    answerLabel: 'Slope (m)',
    answerPlaceholder: 'Enter slope',
    expectedAnswer: '1',
    formulaHeading: 'm = (y₂ - y₁) / (x₂ - x₁)',
    solutionWorking: 'm = (7 - 5) / (3 - 1) = 2 / 2 = 1',
    steps: [{ stepNumber: 1, calculation: 'm = (7 - 5) / (3 - 1) = 2 / 2 = 1' }],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q1(ii)
  {
    id: 'cgbse-g10-math-c6-ex3-q1-2',
    exerciseId: 'cgbse-g10-math-c6-ex3',
    batchNumber: 1,
    questionNumber: 2,
    shortLabel: '1(ii)',
    questionType: 'expression',
    questionText: 'Find the slope of the line segment CD joining C(2, 4) and D(5, 6).',
    givenItems: [
      { label: 'C', value: '(2, 4)', tone: 'blue' },
      { label: 'D', value: '(5, 6)', tone: 'indigo' },
    ],
    answerLabel: 'Slope (m)',
    answerPlaceholder: 'Enter slope',
    expectedAnswer: '2/3',
    formulaHeading: 'm = (y₂ - y₁) / (x₂ - x₁)',
    solutionWorking: 'm = (6 - 4) / (5 - 2) = 2/3',
    steps: [{ stepNumber: 1, calculation: 'm = (6 - 4) / (5 - 2) = 2/3' }],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q1(iii)
  {
    id: 'cgbse-g10-math-c6-ex3-q1-3',
    exerciseId: 'cgbse-g10-math-c6-ex3',
    batchNumber: 1,
    questionNumber: 3,
    shortLabel: '1(iii)',
    questionType: 'expression',
    questionText: 'Find the slope of the line segment EF joining E(1, 3) and F(2, 1).',
    givenItems: [
      { label: 'E', value: '(1, 3)', tone: 'blue' },
      { label: 'F', value: '(2, 1)', tone: 'indigo' },
    ],
    answerLabel: 'Slope (m)',
    answerPlaceholder: 'Enter slope',
    expectedAnswer: '-2',
    formulaHeading: 'm = (y₂ - y₁) / (x₂ - x₁)',
    solutionWorking: 'm = (1 - 3) / (2 - 1) = -2 / 1 = -2',
    steps: [{ stepNumber: 1, calculation: 'm = (1 - 3) / (2 - 1) = -2' }],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q1(iv)
  {
    id: 'cgbse-g10-math-c6-ex3-q1-4',
    exerciseId: 'cgbse-g10-math-c6-ex3',
    batchNumber: 1,
    questionNumber: 4,
    shortLabel: '1(iv)',
    questionType: 'expression',
    questionText: 'Find the slope of the line segment GH joining G(3, 2) and H(6, 2).',
    givenItems: [
      { label: 'G', value: '(3, 2)', tone: 'blue' },
      { label: 'H', value: '(6, 2)', tone: 'indigo' },
    ],
    answerLabel: 'Slope (m)',
    answerPlaceholder: 'Enter slope',
    expectedAnswer: '0',
    formulaHeading: 'm = (y₂ - y₁) / (x₂ - x₁)',
    solutionWorking: 'm = (2 - 2) / (6 - 3) = 0 / 3 = 0',
    steps: [{ stepNumber: 1, calculation: 'm = (2 - 2) / (6 - 3) = 0 (horizontal segment)' }],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q1(v)
  {
    id: 'cgbse-g10-math-c6-ex3-q1-5',
    exerciseId: 'cgbse-g10-math-c6-ex3',
    batchNumber: 1,
    questionNumber: 5,
    shortLabel: '1(v)',
    questionType: 'mcq',
    questionText: 'Find the slope of the line segment IJ joining I(7, 5) and J(7, 1).',
    options: [
      { id: 'opt-a', label: 'A', text: 'Undefined (Not defined)' },
      { id: 'opt-b', label: 'B', text: '0' },
      { id: 'opt-c', label: 'C', text: '-4' },
      { id: 'opt-d', label: 'D', text: '4' },
    ],
    correctOptionId: 'opt-a',
    explanation:
      'Substituting into the slope formula gives (1 - 5) / (7 - 7) = -4 / 0. Division by zero is undefined, so a vertical line segment has an undefined slope.',
    steps: [
      { stepNumber: 1, calculation: 'm = (1 - 5) / (7 - 7) = -4 / 0' },
      { stepNumber: 2, calculation: 'Division by zero is not defined ⇒ Slope is Undefined' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q2
  {
    id: 'cgbse-g10-math-c6-ex3-q2',
    exerciseId: 'cgbse-g10-math-c6-ex3',
    batchNumber: 2,
    questionNumber: 6,
    shortLabel: '2',
    questionType: 'expression',
    questionText: 'What is the slope of a line parallel to the x-axis?',
    givenItems: [{ label: 'Inclination (θ)', value: '0°', tone: 'blue' }],
    answerLabel: 'Slope (m)',
    answerPlaceholder: 'Enter slope',
    expectedAnswer: '0',
    formulaHeading: 'm = tan θ = tan 0°',
    solutionWorking: [
      'A horizontal line has constant y-coordinate, such as G(3, 2) and H(6, 2).',
      'm = (2 - 2) / (6 - 3) = 0 / 3 = 0, and equivalently tan 0° = 0.',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: 'Using horizontal points G(3, 2) and H(6, 2): m = (2 - 2)/(6 - 3) = 0' },
      { stepNumber: 2, calculation: 'Equivalently, inclination θ = 0° ⇒ m = tan 0° = 0' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q3
  {
    id: 'cgbse-g10-math-c6-ex3-q3',
    exerciseId: 'cgbse-g10-math-c6-ex3',
    batchNumber: 2,
    questionNumber: 7,
    shortLabel: '3',
    questionType: 'dual-input',
    questionText:
      'A line passes through (7, 10) with slope 5/6. Find (i) the x-coordinate when y = 15, and (ii) the x-coordinate when y = -3.',
    givenItems: [
      { label: 'Point', value: '(7, 10)', tone: 'blue' },
      { label: 'Slope (m)', value: '5/6', tone: 'indigo' },
    ],
    fieldA: { label: 'x when y = 15', placeholder: 'Enter x-coordinate', expected: '13' },
    fieldB: { label: 'x when y = -3', placeholder: 'Enter x-coordinate', expected: '-43/5' },
    formulaHeading: '(y - 10) / (x - 7) = 5/6',
    solutionWorking: [
      '(i) When y = 15: (15 - 10) / (x - 7) = 5/6 ⇒ 5 / (x - 7) = 5/6 ⇒ x - 7 = 6 ⇒ x = 13',
      '(ii) When y = -3: (-3 - 10) / (x - 7) = 5/6 ⇒ -13 / (x - 7) = 5/6 ⇒ 5x - 35 = -78 ⇒ 5x = -43 ⇒ x = -43/5 = -8.6',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: 'For y = 15: 5 / (x - 7) = 5/6 ⇒ x = 13' },
      { stepNumber: 2, calculation: 'For y = -3: -13 / (x - 7) = 5/6 ⇒ 5x = -43 ⇒ x = -43/5 (-8.6)' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q4
  {
    id: 'cgbse-g10-math-c6-ex3-q4',
    exerciseId: 'cgbse-g10-math-c6-ex3',
    batchNumber: 2,
    questionNumber: 8,
    shortLabel: '4',
    questionType: 'expression',
    questionText: 'Find the slope of the line passing through (3, 7) and (6, 8).',
    givenItems: [
      { label: 'Point 1', value: '(3, 7)', tone: 'blue' },
      { label: 'Point 2', value: '(6, 8)', tone: 'indigo' },
    ],
    answerLabel: 'Slope (m)',
    answerPlaceholder: 'Enter slope',
    expectedAnswer: '1/3',
    formulaHeading: 'm = (y₂ - y₁) / (x₂ - x₁)',
    solutionWorking: 'm = (8 - 7) / (6 - 3) = 1/3',
    steps: [{ stepNumber: 1, calculation: 'm = (8 - 7) / (6 - 3) = 1/3' }],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q5
  {
    id: 'cgbse-g10-math-c6-ex3-q5',
    exerciseId: 'cgbse-g10-math-c6-ex3',
    batchNumber: 2,
    questionNumber: 9,
    shortLabel: '5',
    questionType: 'dual-input',
    questionText:
      'Rewrite 5x + 6y = 7 in slope-intercept form y = mx + c and enter the slope m and y-intercept c.',
    givenItems: [{ label: 'Equation', value: '5x + 6y = 7', tone: 'blue' }],
    fieldA: { label: 'Slope (m)', placeholder: 'Enter slope m', expected: '-5/6' },
    fieldB: { label: 'y-intercept (c)', placeholder: 'Enter intercept c', expected: '7/6' },
    formulaHeading: 'y = mx + c',
    solutionWorking: [
      '5x + 6y = 7',
      '6y = -5x + 7',
      'y = (-5/6)x + 7/6',
      'Comparing with y = mx + c: m = -5/6, c = 7/6',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: 'Isolate y: 6y = -5x + 7' },
      { stepNumber: 2, calculation: 'Divide by 6: y = (-5/6)x + 7/6' },
      { stepNumber: 3, calculation: 'Slope m = -5/6, y-intercept c = 7/6' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q6
  {
    id: 'cgbse-g10-math-c6-ex3-q6',
    exerciseId: 'cgbse-g10-math-c6-ex3',
    batchNumber: 3,
    questionNumber: 10,
    shortLabel: '6',
    questionType: 'mcq',
    questionText:
      'Find the equation of the straight line with y-intercept 3 units and slope 5/4.',
    options: [
      { id: 'opt-a', label: 'A', text: '5x - 4y + 12 = 0' },
      { id: 'opt-b', label: 'B', text: '5x + 4y - 12 = 0' },
      { id: 'opt-c', label: 'C', text: '4x - 5y + 12 = 0' },
      { id: 'opt-d', label: 'D', text: '5x - 4y + 3 = 0' },
    ],
    correctOptionId: 'opt-a',
    explanation:
      'Using y = mx + c with m = 5/4 and c = 3 gives y = (5/4)x + 3 ⇒ 4y = 5x + 12 ⇒ 5x - 4y + 12 = 0.',
    steps: [
      { stepNumber: 1, calculation: 'y = (5/4)x + 3' },
      { stepNumber: 2, calculation: 'Multiply by 4: 4y = 5x + 12' },
      { stepNumber: 3, calculation: 'Rearrange: 5x - 4y + 12 = 0' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q7
  {
    id: 'cgbse-g10-math-c6-ex3-q7',
    exerciseId: 'cgbse-g10-math-c6-ex3',
    batchNumber: 3,
    questionNumber: 11,
    shortLabel: '7',
    questionType: 'mcq',
    questionText: 'What is the slope of a line parallel to the y-axis?',
    options: [
      { id: 'opt-a', label: 'A', text: 'Undefined (Not defined)' },
      { id: 'opt-b', label: 'B', text: '0' },
      { id: 'opt-c', label: 'C', text: '1' },
      { id: 'opt-d', label: 'D', text: '-1' },
    ],
    correctOptionId: 'opt-a',
    explanation:
      'A line parallel to the y-axis is vertical (inclination θ = 90° and x₂ - x₁ = 0). Since tan 90° and division by zero are undefined, its slope is Undefined (Not defined).',
    steps: [
      { stepNumber: 1, calculation: 'Inclination with positive x-axis is θ = 90°' },
      { stepNumber: 2, calculation: 'm = tan 90° is Undefined (Not defined)' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q8
  {
    id: 'cgbse-g10-math-c6-ex3-q8',
    exerciseId: 'cgbse-g10-math-c6-ex3',
    batchNumber: 3,
    questionNumber: 12,
    shortLabel: '8',
    questionType: 'mcq',
    questionText:
      'Find the equation of the line with y-intercept 6 units and slope -5/3.',
    options: [
      { id: 'opt-a', label: 'A', text: '5x + 3y - 18 = 0' },
      { id: 'opt-b', label: 'B', text: '5x - 3y + 18 = 0' },
      { id: 'opt-c', label: 'C', text: '3x + 5y - 18 = 0' },
      { id: 'opt-d', label: 'D', text: '5x + 3y - 6 = 0' },
    ],
    correctOptionId: 'opt-a',
    explanation:
      'Using y = mx + c with m = -5/3 and c = 6 gives y = (-5/3)x + 6 ⇒ 3y = -5x + 18 ⇒ 5x + 3y - 18 = 0.',
    steps: [
      { stepNumber: 1, calculation: 'y = (-5/3)x + 6' },
      { stepNumber: 2, calculation: 'Multiply by 3: 3y = -5x + 18' },
      { stepNumber: 3, calculation: 'Rearrange: 5x + 3y - 18 = 0' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q9
  {
    id: 'cgbse-g10-math-c6-ex3-q9',
    exerciseId: 'cgbse-g10-math-c6-ex3',
    batchNumber: 3,
    questionNumber: 13,
    shortLabel: '9',
    questionType: 'mcq',
    questionText:
      'Find the equation of the line with slope 7/3 passing through (6, 0).',
    options: [
      { id: 'opt-a', label: 'A', text: '7x - 3y - 42 = 0' },
      { id: 'opt-b', label: 'B', text: '7x + 3y - 42 = 0' },
      { id: 'opt-c', label: 'C', text: '3x - 7y - 18 = 0' },
      { id: 'opt-d', label: 'D', text: '7x - 3y + 42 = 0' },
    ],
    correctOptionId: 'opt-a',
    explanation:
      'Using point-slope form y - y₁ = m(x - x₁): y - 0 = (7/3)(x - 6) ⇒ 3y = 7x - 42 ⇒ 7x - 3y - 42 = 0.',
    steps: [
      { stepNumber: 1, calculation: 'y - 0 = (7/3)(x - 6)' },
      { stepNumber: 2, calculation: 'Multiply by 3: 3y = 7x - 42' },
      { stepNumber: 3, calculation: 'Rearrange: 7x - 3y - 42 = 0' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q10
  {
    id: 'cgbse-g10-math-c6-ex3-q10',
    exerciseId: 'cgbse-g10-math-c6-ex3',
    batchNumber: 3,
    questionNumber: 14,
    shortLabel: '10',
    questionType: 'expression',
    questionText:
      'Find the slope of the straight line passing through the origin (0, 0) and (2, 3).',
    givenItems: [
      { label: 'Origin', value: '(0, 0)', tone: 'blue' },
      { label: 'Point', value: '(2, 3)', tone: 'indigo' },
    ],
    answerLabel: 'Slope (m)',
    answerPlaceholder: 'Enter slope',
    expectedAnswer: '3/2',
    formulaHeading: 'm = (y₂ - y₁) / (x₂ - x₁)',
    solutionWorking: 'm = (3 - 0) / (2 - 0) = 3/2 = 1.5',
    steps: [{ stepNumber: 1, calculation: 'm = (3 - 0) / (2 - 0) = 3/2 = 1.5' }],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
];
