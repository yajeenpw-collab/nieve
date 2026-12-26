/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {
  InteractiveExerciseQuestion,
  PolynomialExerciseInfo,
} from './cgbseClass10MathPolynomialsData';

export const HEIGHT_DIST_CHAPTER_ID = 'cgbse-g10-math-c10';

export const HEIGHT_DIST_STORAGE_KEY_PREFIX =
  'nieve_cgbse_g10_math_height_dist_questions_';

export const HEIGHT_DIST_EXERCISES: PolynomialExerciseInfo[] = [
  {
    id: 'cgbse-g10-math-c10-ex1',
    exerciseNumber: 1,
    title: 'Exercise 1: Angles of Elevation & Depression',
    description:
      'Solving height and distance problems using angles of elevation, angles of depression, and trigonometric ratios.',
  },
];

/**
 * Verified CGBSE Class 10 Mathematics Chapter 10 Exercise 1 Questions (11 items: Q1–Q11)
 * Topic: Angles of Elevation & Depression
 */
export const VERIFIED_HEIGHT_DIST_EX1_QUESTIONS: InteractiveExerciseQuestion[] = [
  // Q1
  {
    id: 'cgbse-g10-math-c10-ex1-q1',
    exerciseId: 'cgbse-g10-math-c10-ex1',
    batchNumber: 1,
    questionNumber: 1,
    shortLabel: '1',
    questionType: 'mcq',
    questionText:
      'From a point on the ground 90 m away from the foot of a tower, the angle of elevation of the top of the tower is 30°. Find the height of the tower.',
    options: [
      { id: 'opt-a', label: 'A', text: '30√3 m' },
      { id: 'opt-b', label: 'B', text: '45√3 m' },
      { id: 'opt-c', label: 'C', text: '90√3 m' },
      { id: 'opt-d', label: 'D', text: '30 m' },
    ],
    correctOptionId: 'opt-a',
    explanation:
      'Using tan 30° = h/90 gives h = 90/√3 = (90√3)/3 = 30√3 m ≈ 51.96 m.',
    steps: [
      { stepNumber: 1, calculation: 'Let height of the tower = h m; base distance = 90 m' },
      { stepNumber: 2, calculation: 'tan 30° = h / 90 ⇒ 1/√3 = h / 90' },
      { stepNumber: 3, calculation: 'h = 90 / √3 = (90√3) / 3 = 30√3 m ≈ 51.96 m' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q2
  {
    id: 'cgbse-g10-math-c10-ex1-q2',
    exerciseId: 'cgbse-g10-math-c10-ex1',
    batchNumber: 1,
    questionNumber: 2,
    shortLabel: '2',
    questionType: 'expression',
    questionText:
      'A vertical pillar has height 3h m. Find the angle of elevation of the top of the pillar from a point at a distance √3 h m from its foot.',
    givenItems: [
      { label: 'Height', value: '3h m', tone: 'blue' },
      { label: 'Distance', value: '√3 h m', tone: 'indigo' },
    ],
    answerLabel: 'Angle of elevation θ (°)',
    answerPlaceholder: 'Enter angle',
    unitSuffix: '°',
    expectedAnswer: '60',
    formulaHeading: 'tan θ = Opposite / Adjacent',
    solutionWorking: [
      'tan θ = 3h / (√3 h) = 3 / √3 = √3',
      'Since √3 = tan 60°, we get θ = 60°.',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: 'tan θ = 3h / (√3 h)' },
      { stepNumber: 2, calculation: 'tan θ = 3 / √3 = √3 = tan 60°' },
      { stepNumber: 3, calculation: 'Therefore, θ = 60°' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q3
  {
    id: 'cgbse-g10-math-c10-ex1-q3',
    exerciseId: 'cgbse-g10-math-c10-ex1',
    batchNumber: 1,
    questionNumber: 3,
    shortLabel: '3',
    questionType: 'expression',
    questionText:
      'A kite is flying at a height of 60 m above the ground. Its string is tied to a peg on the ground and makes an angle of 30° with the ground. Assuming the string is taut, find the length of the string.',
    givenItems: [
      { label: 'Height', value: '60 m', tone: 'blue' },
      { label: 'Angle', value: '30°', tone: 'indigo' },
    ],
    answerLabel: 'Length of string (m)',
    answerPlaceholder: 'Enter length',
    unitSuffix: 'm',
    expectedAnswer: '120',
    formulaHeading: 'sin θ = Opposite / Hypotenuse',
    solutionWorking: [
      'Let the length of the string = l m.',
      'sin 30° = 60 / l ⇒ 1/2 = 60 / l',
      'l = 60 × 2 = 120 m.',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: 'Let length of the taut string = l m' },
      { stepNumber: 2, calculation: 'sin 30° = 60 / l ⇒ 1/2 = 60 / l' },
      { stepNumber: 3, calculation: 'l = 120 m' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q4
  {
    id: 'cgbse-g10-math-c10-ex1-q4',
    exerciseId: 'cgbse-g10-math-c10-ex1',
    batchNumber: 1,
    questionNumber: 4,
    shortLabel: '4',
    questionType: 'expression',
    questionText:
      'From the foot of a pillar, the angle of elevation of the top of a 15 m high building is 30°, and from the foot of the building, the angle of elevation of the top of the pillar is 60°. Find the height of the pillar.',
    givenItems: [
      { label: 'Building', value: '15 m (elevation 30°)', tone: 'blue' },
      { label: 'Pillar', value: 'Elevation 60°', tone: 'indigo' },
    ],
    answerLabel: 'Height of pillar (m)',
    answerPlaceholder: 'Enter height',
    unitSuffix: 'm',
    expectedAnswer: '45',
    formulaHeading: 'Use the common horizontal distance x',
    solutionWorking: [
      'From the foot of the pillar: tan 30° = 15 / x ⇒ x = 15√3 m.',
      'From the foot of the building: tan 60° = h / x ⇒ h = x√3.',
      'Substitute x = 15√3: h = 15√3 × √3 = 15 × 3 = 45 m.',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: 'Let distance between building and pillar = x m, pillar height = h m' },
      { stepNumber: 2, calculation: 'tan 30° = 15 / x ⇒ x = 15√3 m' },
      { stepNumber: 3, calculation: 'tan 60° = h / x ⇒ h = x√3 = (15√3)√3 = 45 m' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q5
  {
    id: 'cgbse-g10-math-c10-ex1-q5',
    exerciseId: 'cgbse-g10-math-c10-ex1',
    batchNumber: 2,
    questionNumber: 5,
    shortLabel: '5',
    questionType: 'expression',
    questionText:
      'The horizontal distance between two towers is 120 m. The angle of elevation of the top of the first tower as seen from the top of the second tower is 30°. If the second tower is 40 m high, find the height of the first tower (use √3 = 1.732).',
    givenItems: [
      { label: 'Distance', value: '120 m', tone: 'blue' },
      { label: 'Second tower', value: '40 m, angle 30°', tone: 'indigo' },
    ],
    answerLabel: 'Height of first tower (m)',
    answerPlaceholder: 'Enter height',
    unitSuffix: 'm',
    expectedAnswer: '109.28',
    alternateExpectedAnswers: ['109.280'],
    formulaHeading: 'Total height = 40 + 120 tan 30°',
    solutionWorking: [
      'Height difference d above the second tower: tan 30° = d / 120 ⇒ d = 120 / √3 = 40√3 m.',
      'Height of first tower = 40 + 40√3 = 40(√3 + 1) m.',
      'Using √3 = 1.732: 40 × 2.732 = 109.28 m.',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: 'Let extra height of first tower = d m; tan 30° = d / 120' },
      { stepNumber: 2, calculation: 'd = 120 / √3 = 40√3 m' },
      { stepNumber: 3, calculation: 'Total height = 40 + 40√3 = 40(√3 + 1) m = 40 × 2.732 = 109.28 m' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q6 (proof)
  {
    id: 'cgbse-g10-math-c10-ex1-q6',
    exerciseId: 'cgbse-g10-math-c10-ex1',
    batchNumber: 2,
    questionNumber: 6,
    shortLabel: '6',
    questionType: 'mcq',
    questionText:
      'From two points at distances a and b from the base of a tower in the same straight line, the angles of elevation of the top of the tower are complementary (θ and 90° − θ). Which step proves that the height of the tower is h = √(ab)?',
    options: [
      { id: 'opt-a', label: 'A', text: 'Adding tan θ = h/a and cot θ = h/b gives h(1/a + 1/b) = 1' },
      { id: 'opt-b', label: 'B', text: 'Multiplying tan θ = h/a and tan(90° − θ) = cot θ = h/b gives h²/(ab) = 1 ⇒ h = √(ab)' },
      { id: 'opt-c', label: 'C', text: 'Subtracting tan θ = h/a from cot θ = h/b gives h² = a − b' },
      { id: 'opt-d', label: 'D', text: 'Equating tan θ = h/a and cot θ = h/b gives h = (a + b)/2' },
    ],
    correctOptionId: 'opt-b',
    explanation:
      'From the two right triangles, tan θ = h/a and tan(90° − θ) = cot θ = h/b. Since tan θ · cot θ = 1, multiplying gives (h/a)(h/b) = 1 ⇒ h² = ab ⇒ h = √(ab).',
    steps: [
      { stepNumber: 1, calculation: 'From point at distance a: tan θ = h / a' },
      { stepNumber: 2, calculation: 'From point at distance b: tan(90° − θ) = h / b ⇒ cot θ = h / b' },
      { stepNumber: 3, calculation: 'Multiply both equations: tan θ · cot θ = (h/a)(h/b)' },
      { stepNumber: 4, calculation: '1 = h² / (ab) ⇒ h² = ab ⇒ h = √(ab) (hence proved)' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q7
  {
    id: 'cgbse-g10-math-c10-ex1-q7',
    exerciseId: 'cgbse-g10-math-c10-ex1',
    batchNumber: 2,
    questionNumber: 7,
    shortLabel: '7',
    questionType: 'dual-input',
    questionText:
      'From the top of a 15 m high building, the angle of elevation of the top of a tower is 60° and the angle of depression of the foot of the tower is 30°. Using √3 = 1.732, find the height of the tower and the distance between the building and the tower.',
    givenItems: [
      { label: 'Building height', value: '15 m', tone: 'blue' },
      { label: 'Elevation / Depression', value: '60° / 30°', tone: 'indigo' },
    ],
    fieldA: { label: 'Height of tower (m)', placeholder: 'Enter height', expected: '60', unitSuffix: 'm' },
    fieldB: { label: 'Distance (m)', placeholder: 'Enter distance', expected: '25.98', unitSuffix: 'm' },
    formulaHeading: 'Two right triangles sharing horizontal distance x',
    solutionWorking: [
      'From angle of depression 30°: tan 30° = 15 / x ⇒ x = 15√3 m ≈ 15 × 1.732 = 25.98 m.',
      'From angle of elevation 60°: tan 60° = (H − 15) / x ⇒ H − 15 = x√3 = (15√3)√3 = 45 m.',
      'Total tower height H = 15 + 45 = 60 m.',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: 'tan 30° = 15 / x ⇒ x = 15√3 m = 15 × 1.732 = 25.98 m' },
      { stepNumber: 2, calculation: 'tan 60° = (H − 15) / x ⇒ H − 15 = (15√3)√3 = 45 m' },
      { stepNumber: 3, calculation: 'Tower height H = 15 + 45 = 60 m; Distance = 25.98 m' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q8
  {
    id: 'cgbse-g10-math-c10-ex1-q8',
    exerciseId: 'cgbse-g10-math-c10-ex1',
    batchNumber: 2,
    questionNumber: 8,
    shortLabel: '8',
    questionType: 'expression',
    questionText:
      'Two points A and B on one bank of a river are 40 m apart. A point C on the opposite parallel bank is such that ∠BAC = 60° and ∠ABC = 30°. Find the width of the river (use √3 = 1.732).',
    givenItems: [
      { label: 'AB', value: '40 m', tone: 'blue' },
      { label: 'Angles', value: '∠BAC = 60°, ∠ABC = 30°', tone: 'indigo' },
    ],
    answerLabel: 'Width of river (m)',
    answerPlaceholder: 'Enter width',
    unitSuffix: 'm',
    expectedAnswer: '17.32',
    formulaHeading: 'Drop perpendicular CD ⊥ AB of length h',
    solutionWorking: [
      'Let AD = x, BD = 40 − x, and width CD = h.',
      'In △ACD: tan 60° = h / x ⇒ h = √3 x.',
      'In △BCD: tan 30° = h / (40 − x) ⇒ 40 − x = √3 h = 3x ⇒ 4x = 40 ⇒ x = 10 m.',
      'Width h = 10√3 = 10 × 1.732 = 17.32 m.',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: 'Drop CD ⊥ AB with CD = h, AD = x, BD = 40 − x' },
      { stepNumber: 2, calculation: 'tan 60° = h / x ⇒ h = √3 x' },
      { stepNumber: 3, calculation: 'tan 30° = h / (40 − x) ⇒ 40 − x = √3 h = 3x ⇒ x = 10 m' },
      { stepNumber: 4, calculation: 'h = 10√3 = 10 × 1.732 = 17.32 m' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q9
  {
    id: 'cgbse-g10-math-c10-ex1-q9',
    exerciseId: 'cgbse-g10-math-c10-ex1',
    batchNumber: 3,
    questionNumber: 9,
    shortLabel: '9',
    questionType: 'expression',
    questionText:
      'From a point on the ground, the angles of elevation of the top of a temple and the top of a flagstaff mounted on it are 30° and 60° respectively. If the height of the temple is 10 m, find the height of the flagstaff.',
    givenItems: [
      { label: 'Temple height', value: '10 m', tone: 'blue' },
      { label: 'Angles', value: '30° and 60°', tone: 'indigo' },
    ],
    answerLabel: 'Height of flagstaff (m)',
    answerPlaceholder: 'Enter height',
    unitSuffix: 'm',
    expectedAnswer: '20',
    formulaHeading: 'Shared horizontal distance x from the observer',
    solutionWorking: [
      'Let flagstaff height = h m and observer distance = x m.',
      'tan 30° = 10 / x ⇒ x = 10√3 m.',
      'tan 60° = (h + 10) / x ⇒ h + 10 = x√3 = (10√3)√3 = 30.',
      'Therefore, h = 30 − 10 = 20 m.',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: 'tan 30° = 10 / x ⇒ x = 10√3 m' },
      { stepNumber: 2, calculation: 'tan 60° = (h + 10) / x ⇒ h + 10 = x√3 = 30' },
      { stepNumber: 3, calculation: 'h = 30 − 10 = 20 m' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q10
  {
    id: 'cgbse-g10-math-c10-ex1-q10',
    exerciseId: 'cgbse-g10-math-c10-ex1',
    batchNumber: 3,
    questionNumber: 10,
    shortLabel: '10',
    questionType: 'mcq',
    questionText:
      'Two electric poles of equal height stand opposite each other on a 40 m wide road. From a point on the road between them, the angles of elevation of the tops of the first and second poles are 30° and 60° respectively. Find the height of each pole and the distances of the point from the first and second poles.',
    options: [
      { id: 'opt-a', label: 'A', text: 'Height = 20√3 m; Distances = 20 m and 20 m' },
      { id: 'opt-b', label: 'B', text: 'Height = 10√3 m; Distances = 10 m (from first pole) and 30 m (from second pole)' },
      { id: 'opt-c', label: 'C', text: 'Height = 10√3 m; Distances = 30 m (from first pole) and 10 m (from second pole)' },
      { id: 'opt-d', label: 'D', text: 'Height = 30 m; Distances = 30 m (from first pole) and 10 m (from second pole)' },
    ],
    correctOptionId: 'opt-c',
    explanation:
      'Let the distance from the first pole be x, so the distance from the second pole is 40 − x. Then h = x/√3 = (40 − x)√3 ⇒ x = 3(40 − x) ⇒ x = 30 m, 40 − x = 10 m, and h = 10√3 m.',
    steps: [
      { stepNumber: 1, calculation: 'Let pole height = h; distance from first pole = x, second pole = 40 − x' },
      { stepNumber: 2, calculation: 'tan 30° = h / x ⇒ h = x / √3' },
      { stepNumber: 3, calculation: 'tan 60° = h / (40 − x) ⇒ h = (40 − x)√3' },
      { stepNumber: 4, calculation: 'x / √3 = (40 − x)√3 ⇒ x = 120 − 3x ⇒ x = 30 m, 40 − x = 10 m' },
      { stepNumber: 5, calculation: 'h = 10√3 m' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q11
  {
    id: 'cgbse-g10-math-c10-ex1-q11',
    exerciseId: 'cgbse-g10-math-c10-ex1',
    batchNumber: 3,
    questionNumber: 11,
    shortLabel: '11',
    questionType: 'mcq',
    questionText:
      'An observer sees a balloon moving horizontally at a height of 90 m. At one instant, the angle of elevation of the balloon is 45°, and after some time it decreases to 30°. Find the distance travelled by the balloon between these two positions.',
    options: [
      { id: 'opt-a', label: 'A', text: '90√3 m' },
      { id: 'opt-b', label: 'B', text: '90(√3 + 1) m' },
      { id: 'opt-c', label: 'C', text: '45(√3 − 1) m' },
      { id: 'opt-d', label: 'D', text: '90(√3 − 1) m' },
    ],
    correctOptionId: 'opt-d',
    explanation:
      'At 45°, horizontal distance x = 90 m. At 30°, x + y = 90√3 m. Hence distance travelled y = 90√3 − 90 = 90(√3 − 1) m ≈ 65.88 m.',
    steps: [
      { stepNumber: 1, calculation: 'First position (45°): tan 45° = 90 / x ⇒ x = 90 m' },
      { stepNumber: 2, calculation: 'Second position (30°): tan 30° = 90 / (x + y) ⇒ x + y = 90√3 m' },
      { stepNumber: 3, calculation: 'y = 90√3 − 90 = 90(√3 − 1) m ≈ 65.88 m' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
];
