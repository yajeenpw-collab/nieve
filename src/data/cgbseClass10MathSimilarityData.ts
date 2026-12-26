/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {
  InteractiveExerciseQuestion,
  PolynomialExerciseInfo,
} from './cgbseClass10MathPolynomialsData';

export const SIMILARITY_CHAPTER_ID = 'cgbse-g10-math-c11';

export const SIMILARITY_STORAGE_KEY_PREFIX =
  'nieve_cgbse_g10_math_similarity_questions_';

export const SIMILARITY_EXERCISES: PolynomialExerciseInfo[] = [
  {
    id: 'cgbse-g10-math-c11-ex1',
    exerciseNumber: 1,
    title: 'Exercise 1: Scale Factor & Map Scaling',
    description:
      'Calculating actual distances, areas, and scaled lengths using map scales and scale factors.',
  },
  {
    id: 'cgbse-g10-math-c11-ex2',
    exerciseNumber: 2,
    title: 'Exercise 2: Basic Proportionality Theorem (BPT)',
    description:
      'Applying BPT (Thales’ theorem) and its converse to parallel segments, ratios, and proofs.',
  },
  {
    id: 'cgbse-g10-math-c11-ex3',
    exerciseNumber: 3,
    title: 'Exercise 3: Similar Polygons & Corresponding Parts',
    description:
      'Finding unknown sides, angles, perimeters, and valid similarity correspondences in polygons.',
  },
  {
    id: 'cgbse-g10-math-c11-ex4',
    exerciseNumber: 4,
    title: 'Exercise 4: Similarity of Triangles & Areas',
    description:
      'Applying triangle similarity, shadow/river models, altitude relations, and area-ratio theorems.',
  },
  {
    id: 'cgbse-g10-math-c11-ex5',
    exerciseNumber: 5,
    title: 'Exercise 5: Criteria, Pythagoras & Applications',
    description:
      'Similarity criteria (AA, SAS, SSS), Pythagoras theorem proofs, and scale-model applications.',
  },
];

/**
 * Exercise 1: Scale Factor & Map Scaling (3 Qs: Q1–Q3)
 */
export const VERIFIED_SIMILARITY_EX1_QUESTIONS: InteractiveExerciseQuestion[] = [
  {
    id: 'cgbse-g10-math-c11-ex1-q1',
    exerciseId: 'cgbse-g10-math-c11-ex1',
    batchNumber: 1,
    questionNumber: 1,
    shortLabel: '1',
    questionType: 'expression',
    questionText:
      'A field map uses scale 1 cm : 10 m. On the map the field measures 3 cm × 4 cm. Find the actual area of the field in sq. m.',
    givenItems: [
      { label: 'Scale', value: '1 cm : 10 m', tone: 'blue' },
      { label: 'Map size', value: '3 cm × 4 cm', tone: 'indigo' },
    ],
    answerLabel: 'Actual area (m²)',
    answerPlaceholder: 'Enter area',
    unitSuffix: 'm²',
    expectedAnswer: '1200',
    formulaHeading: 'Scale both length and breadth before multiplying',
    solutionWorking: [
      'Actual length = 3 × 10 = 30 m.',
      'Actual breadth = 4 × 10 = 40 m.',
      'Actual area = 30 × 40 = 1200 m².',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: 'Actual length = 3 × 10 = 30 m' },
      { stepNumber: 2, calculation: 'Actual breadth = 4 × 10 = 40 m' },
      { stepNumber: 3, calculation: 'Actual area = 30 × 40 = 1200 m²' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  {
    id: 'cgbse-g10-math-c11-ex1-q2',
    exerciseId: 'cgbse-g10-math-c11-ex1',
    batchNumber: 1,
    questionNumber: 2,
    shortLabel: '2',
    questionType: 'expression',
    questionText:
      'A square painting has area 3600 sq. cm. If scaled using scale factor 0.1, find its new side length.',
    givenItems: [
      { label: 'Area', value: '3600 sq. cm', tone: 'blue' },
      { label: 'Scale factor', value: '0.1', tone: 'indigo' },
    ],
    answerLabel: 'New side length (cm)',
    answerPlaceholder: 'Enter side length',
    unitSuffix: 'cm',
    expectedAnswer: '6',
    formulaHeading: 'Side of square = √Area',
    solutionWorking: [
      'Original side = √3600 = 60 cm.',
      'New side = 60 × 0.1 = 6 cm.',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: 'Original side = √3600 = 60 cm' },
      { stepNumber: 2, calculation: 'Scaled side = 60 × 0.1 = 6 cm' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  {
    id: 'cgbse-g10-math-c11-ex1-q3',
    exerciseId: 'cgbse-g10-math-c11-ex1',
    batchNumber: 1,
    questionNumber: 3,
    shortLabel: '3',
    questionType: 'expression',
    questionText:
      'On a city map (scale 2 cm : 7 km), the distance from the railway station to the airport is 3 cm. Find the actual distance.',
    givenItems: [
      { label: 'Scale', value: '2 cm : 7 km', tone: 'blue' },
      { label: 'Map distance', value: '3 cm', tone: 'indigo' },
    ],
    answerLabel: 'Actual distance (km)',
    answerPlaceholder: 'Enter distance',
    unitSuffix: 'km',
    expectedAnswer: '10.5',
    alternateExpectedAnswers: ['21/2'],
    formulaHeading: 'Actual distance = (map distance) × (km per cm)',
    solutionWorking: [
      '2 cm represents 7 km ⇒ 1 cm represents 7/2 = 3.5 km.',
      '3 cm represents 3 × 7/2 = 21/2 = 10.5 km.',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: '1 cm = 7/2 = 3.5 km' },
      { stepNumber: 2, calculation: '3 cm = 3 × 3.5 = 10.5 km (or 21/2 km)' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
];

/**
 * Exercise 2: Basic Proportionality Theorem (BPT) (10 Qs: Q1–Q5, Q6(i)–(iii), Q7–Q8)
 */
export const VERIFIED_SIMILARITY_EX2_QUESTIONS: InteractiveExerciseQuestion[] = [
  // Q1
  {
    id: 'cgbse-g10-math-c11-ex2-q1',
    exerciseId: 'cgbse-g10-math-c11-ex2',
    batchNumber: 1,
    questionNumber: 1,
    shortLabel: '1',
    questionType: 'expression',
    questionText:
      'A circular field has radius 52 m. On a map drawn to scale 13 m : 1 cm, find the radius on the map.',
    givenItems: [
      { label: 'Actual radius', value: '52 m', tone: 'blue' },
      { label: 'Scale', value: '13 m : 1 cm', tone: 'indigo' },
    ],
    answerLabel: 'Map radius (cm)',
    answerPlaceholder: 'Enter radius',
    unitSuffix: 'cm',
    expectedAnswer: '4',
    formulaHeading: 'Map length = Actual length ÷ Scale denominator',
    solutionWorking: ['13 m = 1 cm ⇒ 52 m = 52 / 13 = 4 cm.'].join('\n'),
    steps: [{ stepNumber: 1, calculation: 'Map radius = 52 ÷ 13 = 4 cm' }],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q2
  {
    id: 'cgbse-g10-math-c11-ex2-q2',
    exerciseId: 'cgbse-g10-math-c11-ex2',
    batchNumber: 1,
    questionNumber: 2,
    shortLabel: '2',
    questionType: 'mcq',
    questionText:
      'A rectangle has adjacent sides 5 cm and 7.5 cm. Find the areas after scaling by (i) 0.8, (ii) 1.2, and (iii) 1.0, and state whether scale factor 1.0 yields a congruent rectangle.',
    options: [
      {
        id: 'opt-a',
        label: 'A',
        text: '30 cm², 45 cm², 37.5 cm²; No, scale factor 1.0 is only similar',
      },
      {
        id: 'opt-b',
        label: 'B',
        text: '24 cm², 54 cm², 37.5 cm²; Yes, scale factor 1.0 produces a congruent rectangle',
      },
      {
        id: 'opt-c',
        label: 'C',
        text: '24 cm², 54 cm², 37.5 cm²; No, congruence needs scale factor 0',
      },
      {
        id: 'opt-d',
        label: 'D',
        text: '16 cm², 36 cm², 37.5 cm²; Yes, scale factor 1.0 produces a congruent rectangle',
      },
    ],
    correctOptionId: 'opt-b',
    explanation:
      'Scaling by k multiplies both side lengths by k and area by k²: (i) 4 × 6 = 24 cm², (ii) 6 × 9 = 54 cm², (iii) 5 × 7.5 = 37.5 cm² (identical dimensions, so congruent).',
    steps: [
      { stepNumber: 1, calculation: '(i) k = 0.8: sides = 4 cm × 6 cm ⇒ Area = 24 cm²' },
      { stepNumber: 2, calculation: '(ii) k = 1.2: sides = 6 cm × 9 cm ⇒ Area = 54 cm²' },
      { stepNumber: 3, calculation: '(iii) k = 1.0: sides = 5 cm × 7.5 cm ⇒ Area = 37.5 cm² (congruent)' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q3
  {
    id: 'cgbse-g10-math-c11-ex2-q3',
    exerciseId: 'cgbse-g10-math-c11-ex2',
    batchNumber: 1,
    questionNumber: 3,
    shortLabel: '3',
    questionType: 'mcq',
    questionText:
      'In △RST, MN ∥ ST with M on RS, N on RT, RM = 6, and MS = 3. Find (i) TN/NR, (ii) TR/NR, and (iii) TN/RT.',
    options: [
      { id: 'opt-a', label: 'A', text: 'TN/NR = 2, TR/NR = 3, TN/RT = 2/3' },
      { id: 'opt-b', label: 'B', text: 'TN/NR = 1/2, TR/NR = 2/3, TN/RT = 1/3' },
      { id: 'opt-c', label: 'C', text: 'TN/NR = 1/2, TR/NR = 3/2, TN/RT = 1/3' },
      { id: 'opt-d', label: 'D', text: 'TN/NR = 1/3, TR/NR = 3/2, TN/RT = 1/2' },
    ],
    correctOptionId: 'opt-c',
    explanation:
      'By BPT, since MN ∥ ST, NR/TN = RM/MS = 6/3 = 2/1. Hence TN/NR = 1/2, TR/NR = (TN + NR)/NR = 3/2, and TN/RT = 1/(1 + 2) = 1/3.',
    steps: [
      { stepNumber: 1, calculation: 'By BPT: RM/MS = RN/NT ⇒ 6/3 = 2/1 ⇒ TN/NR = 1/2' },
      { stepNumber: 2, calculation: 'TR/NR = (TN + NR)/NR = 1/2 + 1 = 3/2' },
      { stepNumber: 3, calculation: 'TN/RT = MS/RS = 3/(6 + 3) = 3/9 = 1/3' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q4 (proof)
  {
    id: 'cgbse-g10-math-c11-ex2-q4',
    exerciseId: 'cgbse-g10-math-c11-ex2',
    batchNumber: 1,
    questionNumber: 4,
    shortLabel: '4',
    questionType: 'mcq',
    questionText:
      'Using BPT, a line is drawn through the midpoint D of side AB of △ABC parallel to BC, meeting AC at E. Which step proves that E bisects AC (AE = EC)?',
    options: [
      { id: 'opt-a', label: 'A', text: 'Since DE ∥ BC, AD/DB = AE/EC; as AD = DB, AD/DB = 1 ⇒ AE = EC' },
      { id: 'opt-b', label: 'B', text: 'Since D is the midpoint of AB, AD + DB = AE + EC' },
      { id: 'opt-c', label: 'C', text: 'Since DE ∥ BC, DE = BC/2 directly implies AE = EC without ratios' },
      { id: 'opt-d', label: 'D', text: 'Since ∠A = ∠B, △ADE is equilateral so AE = EC' },
    ],
    correctOptionId: 'opt-a',
    explanation:
      'Applying BPT to DE ∥ BC gives AD/DB = AE/EC. Because D is the midpoint of AB, AD = DB so AD/DB = 1, yielding AE/EC = 1 ⇒ AE = EC.',
    steps: [
      { stepNumber: 1, calculation: 'Given: D is midpoint of AB (AD = DB) and DE ∥ BC' },
      { stepNumber: 2, calculation: 'By BPT in △ABC: AD / DB = AE / EC' },
      { stepNumber: 3, calculation: 'Since AD = DB, AD / DB = 1 ⇒ AE / EC = 1 ⇒ AE = EC (proved)' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q5 (proof)
  {
    id: 'cgbse-g10-math-c11-ex2-q5',
    exerciseId: 'cgbse-g10-math-c11-ex2',
    batchNumber: 2,
    questionNumber: 5,
    shortLabel: '5',
    questionType: 'mcq',
    questionText:
      'In △ABC, DF ∥ AE and DE ∥ AC (D on AB; F, E on BC). Which pair of BPT equations proves BF/FE = BE/EC?',
    options: [
      { id: 'opt-a', label: 'A', text: 'BD/DA = BF/FE (from DF ∥ AE in △ABE) and BD/DA = BE/EC (from DE ∥ AC in △ABC)' },
      { id: 'opt-b', label: 'B', text: 'BF/FC = AD/DB and BE/EC = DF/AE' },
      { id: 'opt-c', label: 'C', text: 'DF/AE = BF/FE and DE/AC = FE/EC' },
      { id: 'opt-d', label: 'D', text: 'AD/AB = BF/BE and BD/AB = FE/EC' },
    ],
    correctOptionId: 'opt-a',
    explanation:
      'Both triangles share the common ratio BD/DA. Equating BF/FE = BD/DA and BE/EC = BD/DA directly proves BF/FE = BE/EC.',
    steps: [
      { stepNumber: 1, calculation: 'In △ABE, DF ∥ AE ⇒ by BPT: BD / DA = BF / FE  ...(1)' },
      { stepNumber: 2, calculation: 'In △ABC, DE ∥ AC ⇒ by BPT: BD / DA = BE / EC  ...(2)' },
      { stepNumber: 3, calculation: 'From (1) and (2): BF / FE = BE / EC (hence proved)' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q6(i)
  {
    id: 'cgbse-g10-math-c11-ex2-q6-1',
    exerciseId: 'cgbse-g10-math-c11-ex2',
    batchNumber: 2,
    questionNumber: 6,
    shortLabel: '6(i)',
    questionType: 'mcq',
    questionText:
      'In △PQR, E lies on PQ and F on PR with PE = 3.9 cm, EQ = 3 cm, PF = 3.6 cm, and FR = 2.4 cm. Is EF ∥ QR?',
    options: [
      { id: 'opt-a', label: 'A', text: 'Yes — EF ∥ QR' },
      { id: 'opt-b', label: 'B', text: 'No — EF ∦ QR' },
    ],
    correctOptionId: 'opt-b',
    explanation:
      'PE/EQ = 3.9/3 = 1.3, whereas PF/FR = 3.6/2.4 = 1.5. Since 1.3 ≠ 1.5, by the converse of BPT, EF is NOT parallel to QR.',
    steps: [
      { stepNumber: 1, calculation: 'PE / EQ = 3.9 / 3 = 1.3' },
      { stepNumber: 2, calculation: 'PF / FR = 3.6 / 2.4 = 1.5' },
      { stepNumber: 3, calculation: 'Since 1.3 ≠ 1.5, EF ∦ QR (No)' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q6(ii)
  {
    id: 'cgbse-g10-math-c11-ex2-q6-2',
    exerciseId: 'cgbse-g10-math-c11-ex2',
    batchNumber: 2,
    questionNumber: 7,
    shortLabel: '6(ii)',
    questionType: 'mcq',
    questionText:
      'In △PQR, E lies on PQ and F on PR with PE = 4 cm, QE = 4.5 cm, PF = 8 cm, and RF = 9 cm. Is EF ∥ QR?',
    options: [
      { id: 'opt-a', label: 'A', text: 'Yes — EF ∥ QR' },
      { id: 'opt-b', label: 'B', text: 'No — EF ∦ QR' },
    ],
    correctOptionId: 'opt-a',
    explanation:
      'PE/QE = 4/4.5 = 8/9 and PF/RF = 8/9. Since PE/QE = PF/RF, by the converse of BPT, EF ∥ QR.',
    steps: [
      { stepNumber: 1, calculation: 'PE / QE = 4 / 4.5 = 8 / 9' },
      { stepNumber: 2, calculation: 'PF / RF = 8 / 9' },
      { stepNumber: 3, calculation: 'Since PE / QE = PF / RF, EF ∥ QR (Yes)' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q6(iii)
  {
    id: 'cgbse-g10-math-c11-ex2-q6-3',
    exerciseId: 'cgbse-g10-math-c11-ex2',
    batchNumber: 2,
    questionNumber: 8,
    shortLabel: '6(iii)',
    questionType: 'mcq',
    questionText:
      'In △PQR, E lies on PQ and F on PR with PQ = 1.28 cm, PR = 2.56 cm, PE = 0.18 cm, and PF = 0.36 cm. Is EF ∥ QR?',
    options: [
      { id: 'opt-a', label: 'A', text: 'Yes — EF ∥ QR' },
      { id: 'opt-b', label: 'B', text: 'No — EF ∦ QR' },
    ],
    correctOptionId: 'opt-a',
    explanation:
      'PE/PQ = 0.18/1.28 = 18/128 = 9/64 and PF/PR = 0.36/2.56 = 36/256 = 9/64. Equal ratios imply EF ∥ QR by the converse of BPT.',
    steps: [
      { stepNumber: 1, calculation: 'PE / PQ = 0.18 / 1.28 = 9 / 64' },
      { stepNumber: 2, calculation: 'PF / PR = 0.36 / 2.56 = 9 / 64' },
      { stepNumber: 3, calculation: 'Since PE / PQ = PF / PR, EF ∥ QR (Yes)' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q7 (proof)
  {
    id: 'cgbse-g10-math-c11-ex2-q7',
    exerciseId: 'cgbse-g10-math-c11-ex2',
    batchNumber: 3,
    questionNumber: 9,
    shortLabel: '7',
    questionType: 'mcq',
    questionText:
      'In △PQR with interior point O, DE ∥ OQ and DF ∥ OR (D on OP, E on PQ, F on PR). Which reasoning proves EF ∥ QR?',
    options: [
      { id: 'opt-a', label: 'A', text: 'PE/EQ = PD/DO (in △POQ) and PF/FR = PD/DO (in △POR) ⇒ PE/EQ = PF/FR ⇒ EF ∥ QR by converse of BPT' },
      { id: 'opt-b', label: 'B', text: 'DE = DF directly implies EF ∥ QR' },
      { id: 'opt-c', label: 'C', text: 'PE/PF = OQ/OR ⇒ EF ∥ QR' },
      { id: 'opt-d', label: 'D', text: 'Since O is inside △PQR, every line through D is parallel to QR' },
    ],
    correctOptionId: 'opt-a',
    explanation:
      'By BPT in △POQ and △POR, both PE/EQ and PF/FR equal PD/DO. By the converse of BPT in △PQR, EF ∥ QR.',
    steps: [
      { stepNumber: 1, calculation: 'In △POQ, DE ∥ OQ ⇒ PE / EQ = PD / DO  ...(1)' },
      { stepNumber: 2, calculation: 'In △POR, DF ∥ OR ⇒ PF / FR = PD / DO  ...(2)' },
      { stepNumber: 3, calculation: 'From (1) & (2): PE / EQ = PF / FR ⇒ EF ∥ QR (converse of BPT)' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q8 (proof)
  {
    id: 'cgbse-g10-math-c11-ex2-q8',
    exerciseId: 'cgbse-g10-math-c11-ex2',
    batchNumber: 3,
    questionNumber: 10,
    shortLabel: '8',
    questionType: 'mcq',
    questionText:
      'Points A, B, C lie on OP, OQ, OR respectively such that AB ∥ PQ and AC ∥ PR. Which step proves BC ∥ QR?',
    options: [
      { id: 'opt-a', label: 'A', text: 'OB/BQ = OA/AP (in △OPQ) and OC/CR = OA/AP (in △OPR) ⇒ OB/BQ = OC/CR ⇒ BC ∥ QR by converse of BPT' },
      { id: 'opt-b', label: 'B', text: 'AB + AC = PQ + PR ⇒ BC ∥ QR' },
      { id: 'opt-c', label: 'C', text: 'OB/OC = PQ/PR ⇒ BC ∥ QR' },
      { id: 'opt-d', label: 'D', text: 'OA = OB = OC ⇒ BC ∥ QR' },
    ],
    correctOptionId: 'opt-a',
    explanation:
      'Both △OPQ and △OPR share the ratio OA/AP. Equating OB/BQ = OC/CR and applying the converse of BPT in △OQR proves BC ∥ QR.',
    steps: [
      { stepNumber: 1, calculation: 'In △OPQ, AB ∥ PQ ⇒ OB / BQ = OA / AP  ...(1)' },
      { stepNumber: 2, calculation: 'In △OPR, AC ∥ PR ⇒ OC / CR = OA / AP  ...(2)' },
      { stepNumber: 3, calculation: 'From (1) & (2): OB / BQ = OC / CR ⇒ BC ∥ QR (converse of BPT)' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
];

/**
 * Exercise 3: Similar Polygons & Corresponding Parts (10 Qs)
 */
export const VERIFIED_SIMILARITY_EX3_QUESTIONS: InteractiveExerciseQuestion[] = [
  // Q1(i-ii)
  {
    id: 'cgbse-g10-math-c11-ex3-q1-1',
    exerciseId: 'cgbse-g10-math-c11-ex3',
    batchNumber: 1,
    questionNumber: 1,
    shortLabel: '1(i–ii)',
    questionType: 'dual-input',
    questionText:
      'Similar pentagons OPLMN ~ DEABC have LM = 3, AB = 6, DE = 3.4, and PL = 2. Find (i) OP and (ii) EA.',
    givenItems: [
      { label: 'Correspondence', value: 'OPLMN ~ DEABC', tone: 'blue' },
      { label: 'Sides', value: 'LM = 3, AB = 6, DE = 3.4, PL = 2', tone: 'indigo' },
    ],
    fieldA: { label: 'OP', placeholder: 'Enter OP', expected: '1.7' },
    fieldB: { label: 'EA', placeholder: 'Enter EA', expected: '4' },
    formulaHeading: 'Ratio of corresponding sides = LM/AB = 3/6 = 1/2',
    solutionWorking: [
      'Scale factor (OPLMN to DEABC) = LM / AB = 3 / 6 = 1/2.',
      'OP / DE = 1/2 ⇒ OP = 3.4 / 2 = 1.7.',
      'PL / EA = 1/2 ⇒ EA = 2 × PL = 2 × 2 = 4.',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: 'OP/DE = PL/EA = LM/AB = 3/6 = 1/2' },
      { stepNumber: 2, calculation: 'OP = 3.4 × (1/2) = 1.7' },
      { stepNumber: 3, calculation: 'EA = 2 × 2 = 4' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q1(iii-vi)
  {
    id: 'cgbse-g10-math-c11-ex3-q1-2',
    exerciseId: 'cgbse-g10-math-c11-ex3',
    batchNumber: 1,
    questionNumber: 2,
    shortLabel: '1(iii–vi)',
    questionType: 'mcq',
    questionText:
      'For the same similar pentagons OPLMN ~ DEABC with ∠DEA = 110° and ∠EAB = ∠ABC = 90°, find (iii) m∠OPL, (iv) m∠LMN, (v) the polygon similar to DEABC, and (vi) the corrected form of BCDEA ~ NOPLM.',
    options: [
      {
        id: 'opt-a',
        label: 'A',
        text: 'm∠OPL = 90°, m∠LMN = 110°, DEABC ~ OPLMN, BCDEA ~ NOPLM',
      },
      {
        id: 'opt-b',
        label: 'B',
        text: 'm∠OPL = 110°, m∠LMN = 90°, DEABC ~ OPLMN, BCDEA ~ MNOPL',
      },
      {
        id: 'opt-c',
        label: 'C',
        text: 'm∠OPL = 110°, m∠LMN = 70°, DEABC ~ PLMNO, BCDEA ~ MNOPL',
      },
      {
        id: 'opt-d',
        label: 'D',
        text: 'm∠OPL = 110°, m∠LMN = 90°, DEABC ~ NOPLM, BCDEA ~ LMNOP',
      },
    ],
    correctOptionId: 'opt-b',
    explanation:
      'Vertex matching O↔D, P↔E, L↔A, M↔B, N↔C gives m∠OPL = m∠DEA = 110°, m∠LMN = m∠ABC = 90°, DEABC ~ OPLMN, and BCDEA ~ MNOPL.',
    steps: [
      { stepNumber: 1, calculation: 'Vertex map: O↔D, P↔E, L↔A, M↔B, N↔C' },
      { stepNumber: 2, calculation: 'm∠OPL = m∠DEA = 110°; m∠LMN = m∠ABC = 90°' },
      { stepNumber: 3, calculation: 'DEABC ~ OPLMN and BCDEA ~ MNOPL' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q2(i)
  {
    id: 'cgbse-g10-math-c11-ex3-q2-1',
    exerciseId: 'cgbse-g10-math-c11-ex3',
    batchNumber: 1,
    questionNumber: 3,
    shortLabel: '2(i)',
    questionType: 'dual-input',
    questionText:
      'Right triangles △ABC ~ △PQR have AB = 6, BC = 8, AC = 10 and PQ = x − 2, QR = y + 3, PR = 15. Find x and y.',
    givenItems: [
      { label: '△ABC', value: 'AB = 6, BC = 8, AC = 10', tone: 'blue' },
      { label: '△PQR', value: 'PQ = x − 2, QR = y + 3, PR = 15', tone: 'indigo' },
    ],
    fieldA: { label: 'x', placeholder: 'Enter x', expected: '11' },
    fieldB: { label: 'y', placeholder: 'Enter y', expected: '9' },
    formulaHeading: 'Scale factor PR/AC = 15/10 = 1.5',
    solutionWorking: [
      'Scale factor k = PR / AC = 15 / 10 = 1.5.',
      'x − 2 = 6 × 1.5 = 9 ⇒ x = 11.',
      'y + 3 = 8 × 1.5 = 12 ⇒ y = 9.',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: 'k = PR / AC = 15 / 10 = 1.5' },
      { stepNumber: 2, calculation: 'x − 2 = 6 × 1.5 = 9 ⇒ x = 11' },
      { stepNumber: 3, calculation: 'y + 3 = 8 × 1.5 = 12 ⇒ y = 9' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q2(ii)
  {
    id: 'cgbse-g10-math-c11-ex3-q2-2',
    exerciseId: 'cgbse-g10-math-c11-ex3',
    batchNumber: 1,
    questionNumber: 4,
    shortLabel: '2(ii)',
    questionType: 'dual-input',
    questionText:
      'Similar parallelograms ABCD ~ PQRS have AD = x + 2, DC = 8, ∠BCD = y° and PS = 15, PQ = SR = 12, ∠PSR = 70°. Find x and y.',
    givenItems: [
      { label: 'ABCD', value: 'AD = x + 2, DC = 8, ∠BCD = y°', tone: 'blue' },
      { label: 'PQRS', value: 'PS = 15, SR = 12, ∠PSR = 70°', tone: 'indigo' },
    ],
    fieldA: { label: 'x', placeholder: 'Enter x', expected: '8' },
    fieldB: { label: 'y (°)', placeholder: 'Enter y', expected: '110', unitSuffix: '°' },
    formulaHeading: 'Scale factor SR/DC = 12/8 = 1.5',
    solutionWorking: [
      'PS / AD = SR / DC ⇒ 15 / (x + 2) = 12 / 8 = 1.5 ⇒ x + 2 = 10 ⇒ x = 8.',
      '∠ADC = ∠PSR = 70°.',
      'In parallelogram ABCD, adjacent angles sum to 180° ⇒ y = 180° − 70° = 110°.',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: '15 / (x + 2) = 12 / 8 = 3 / 2 ⇒ x + 2 = 10 ⇒ x = 8' },
      { stepNumber: 2, calculation: '∠ADC = ∠PSR = 70°' },
      { stepNumber: 3, calculation: 'y = ∠BCD = 180° − 70° = 110°' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q3(i)
  {
    id: 'cgbse-g10-math-c11-ex3-q3-1',
    exerciseId: 'cgbse-g10-math-c11-ex3',
    batchNumber: 2,
    questionNumber: 5,
    shortLabel: '3(i)',
    questionType: 'mcq',
    questionText:
      'Two similar quadrilaterals have corresponding sides (16, 14, x, 10) and (y, z, 13, 8). Find x, y, and z.',
    options: [
      { id: 'opt-a', label: 'A', text: 'x = 16.25, y = 12.8, z = 11.2' },
      { id: 'opt-b', label: 'B', text: 'x = 10.4, y = 20, z = 17.5' },
      { id: 'opt-c', label: 'C', text: 'x = 16.25, y = 11.2, z = 12.8' },
      { id: 'opt-d', label: 'D', text: 'x = 15, y = 12.8, z = 11.2' },
    ],
    correctOptionId: 'opt-a',
    explanation:
      'Ratio (2nd to 1st) = 8/10 = 0.8. Therefore x = 13/0.8 = 16.25, y = 16 × 0.8 = 12.8, and z = 14 × 0.8 = 11.2.',
    steps: [
      { stepNumber: 1, calculation: 'k = 8 / 10 = 0.8' },
      { stepNumber: 2, calculation: 'x = 13 ÷ 0.8 = 16.25' },
      { stepNumber: 3, calculation: 'y = 16 × 0.8 = 12.8; z = 14 × 0.8 = 11.2' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q3(ii)
  {
    id: 'cgbse-g10-math-c11-ex3-q3-2',
    exerciseId: 'cgbse-g10-math-c11-ex3',
    batchNumber: 2,
    questionNumber: 6,
    shortLabel: '3(ii)',
    questionType: 'mcq',
    questionText:
      'Two similar right triangles have (hypotenuse 10, side opposite 30° = 5, adjacent = y) and (hypotenuse 14, side opposite angle z = x, adjacent = 7√3, other acute angle 60°). Find x, y, and z.',
    options: [
      { id: 'opt-a', label: 'A', text: 'x = 7√3, y = 5, z = 60°' },
      { id: 'opt-b', label: 'B', text: 'x = 7, y = 5√3, z = 30°' },
      { id: 'opt-c', label: 'C', text: 'x = 7, y = 5√3, z = 60°' },
      { id: 'opt-d', label: 'D', text: 'x = 10, y = 5√3, z = 30°' },
    ],
    correctOptionId: 'opt-b',
    explanation:
      'Ratio (2nd to 1st) = 14/10 = 1.4. So x = 5 × 1.4 = 7, y = 7√3 / 1.4 = 5√3, and z = 90° − 60° = 30°.',
    steps: [
      { stepNumber: 1, calculation: 'k = 14 / 10 = 1.4' },
      { stepNumber: 2, calculation: 'x = 5 × 1.4 = 7; y = 7√3 ÷ 1.4 = 5√3' },
      { stepNumber: 3, calculation: 'z = 90° − 60° = 30°' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q3(iii)
  {
    id: 'cgbse-g10-math-c11-ex3-q3-3',
    exerciseId: 'cgbse-g10-math-c11-ex3',
    batchNumber: 2,
    questionNumber: 7,
    shortLabel: '3(iii)',
    questionType: 'mcq',
    questionText:
      'Two similar quadrilaterals have corresponding sides (15, 21, 18, 27) and (18, x, y, z). Find x, y, and z.',
    options: [
      { id: 'opt-a', label: 'A', text: 'x = 24, y = 21, z = 30' },
      { id: 'opt-b', label: 'B', text: 'x = 25.2, y = 21.6, z = 32.4' },
      { id: 'opt-c', label: 'C', text: 'x = 21.6, y = 25.2, z = 32.4' },
      { id: 'opt-d', label: 'D', text: 'x = 25.2, y = 22.4, z = 32.4' },
    ],
    correctOptionId: 'opt-b',
    explanation:
      'Ratio (2nd to 1st) = 18/15 = 1.2. Therefore x = 21 × 1.2 = 25.2, y = 18 × 1.2 = 21.6, and z = 27 × 1.2 = 32.4.',
    steps: [
      { stepNumber: 1, calculation: 'k = 18 / 15 = 1.2' },
      { stepNumber: 2, calculation: 'x = 21 × 1.2 = 25.2; y = 18 × 1.2 = 21.6; z = 27 × 1.2 = 32.4' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q3(iv)
  {
    id: 'cgbse-g10-math-c11-ex3-q3-4',
    exerciseId: 'cgbse-g10-math-c11-ex3',
    batchNumber: 2,
    questionNumber: 8,
    shortLabel: '3(iv)',
    questionType: 'mcq',
    questionText:
      'Two nested similar trapezoids have outer sides (slant 15, top 10, height 12, bottom 16) and inner sides (slant x, top 6, height z, bottom y). Find x, y, and z.',
    options: [
      { id: 'opt-a', label: 'A', text: 'x = 9, y = 7.2, z = 9.6' },
      { id: 'opt-b', label: 'B', text: 'x = 9, y = 9.6, z = 7.2' },
      { id: 'opt-c', label: 'C', text: 'x = 10, y = 9.6, z = 7.2' },
      { id: 'opt-d', label: 'D', text: 'x = 9, y = 10.6, z = 7.5' },
    ],
    correctOptionId: 'opt-b',
    explanation:
      'Ratio (inner to outer) = 6/10 = 0.6. Therefore x = 15 × 0.6 = 9, y = 16 × 0.6 = 9.6, and z = 12 × 0.6 = 7.2.',
    steps: [
      { stepNumber: 1, calculation: 'k = 6 / 10 = 0.6' },
      { stepNumber: 2, calculation: 'x = 15 × 0.6 = 9; y = 16 × 0.6 = 9.6; z = 12 × 0.6 = 7.2' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q4
  {
    id: 'cgbse-g10-math-c11-ex3-q4',
    exerciseId: 'cgbse-g10-math-c11-ex3',
    batchNumber: 3,
    questionNumber: 9,
    shortLabel: '4',
    questionType: 'mcq',
    questionText:
      'Quadrilateral 1 has sides 4, 6, 6, 8 cm and similar Quadrilateral 2 has sides 6, 9, 9, 12 cm. Find (i) scale factor (2nd to 1st), (ii) both perimeters, and (iii) ratio of perimeters (2nd to 1st).',
    options: [
      {
        id: 'opt-a',
        label: 'A',
        text: 'Scale factor = 1.5 cm; Perimeters = 24 cm and 36 cm; Perimeter ratio = 3 : 2',
      },
      {
        id: 'opt-b',
        label: 'B',
        text: 'Scale factor = 1.5 (3:2); Perimeters = 24 cm and 36 cm; Perimeter ratio = 3 : 2',
      },
      {
        id: 'opt-c',
        label: 'C',
        text: 'Scale factor = 2/3; Perimeters = 24 cm and 36 cm; Perimeter ratio = 2 : 3',
      },
      {
        id: 'opt-d',
        label: 'D',
        text: 'Scale factor = 1.5 (3:2); Perimeters = 24 cm and 36 cm; Perimeter ratio = 9 : 4',
      },
    ],
    correctOptionId: 'opt-b',
    explanation:
      'Scale factor is a dimensionless ratio: 6/4 = 3/2 = 1.5 (not cm). Perimeters are 4+6+6+8 = 24 cm and 6+9+9+12 = 36 cm; their ratio is 36:24 = 3:2.',
    steps: [
      { stepNumber: 1, calculation: 'Scale factor (2nd to 1st) = 6/4 = 3/2 = 1.5 (dimensionless)' },
      { stepNumber: 2, calculation: 'P₁ = 4 + 6 + 6 + 8 = 24 cm; P₂ = 6 + 9 + 9 + 12 = 36 cm' },
      { stepNumber: 3, calculation: 'Perimeter ratio P₂ : P₁ = 36 : 24 = 3 : 2' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q5
  {
    id: 'cgbse-g10-math-c11-ex3-q5',
    exerciseId: 'cgbse-g10-math-c11-ex3',
    batchNumber: 3,
    questionNumber: 10,
    shortLabel: '5',
    questionType: 'mcq',
    questionText:
      'Which statement is mathematically true regarding congruence and similarity of polygons?',
    options: [
      {
        id: 'opt-a',
        label: 'A',
        text: 'Every pair of similar polygons is also congruent.',
      },
      {
        id: 'opt-b',
        label: 'B',
        text: 'Congruent polygons have equal angles but may have different side ratios.',
      },
      {
        id: 'opt-c',
        label: 'C',
        text: 'Every pair of congruent polygons is similar (scale factor 1), but similar polygons need not be congruent (scale factor may differ from 1).',
      },
      {
        id: 'opt-d',
        label: 'D',
        text: 'Two polygons are never both congruent and similar.',
      },
    ],
    correctOptionId: 'opt-c',
    explanation:
      'Congruent polygons have equal corresponding angles and equal corresponding sides (ratio 1), so they are always similar. Similar polygons can have any positive scale factor, so they need not be congruent.',
    steps: [
      { stepNumber: 1, calculation: 'Congruent ⇒ equal angles & equal sides (scale factor k = 1) ⇒ Similar' },
      { stepNumber: 2, calculation: 'Similar ⇒ equal angles & proportional sides (k > 0, not necessarily 1)' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
];

/**
 * Exercise 4: Similarity of Triangles & Areas (9 Qs: Q1–Q9)
 */
export const VERIFIED_SIMILARITY_EX4_QUESTIONS: InteractiveExerciseQuestion[] = [
  // Q1
  {
    id: 'cgbse-g10-math-c11-ex4-q1',
    exerciseId: 'cgbse-g10-math-c11-ex4',
    batchNumber: 1,
    questionNumber: 1,
    shortLabel: '1',
    questionType: 'dual-input',
    questionText:
      'In parallelogram ABCD (AD = BC = 9, AB = DC = 16), line AOE intersects DC at O (DO = 10, OC = 6) and meets BC extended at E, with AO = 15, OE = x, and CE = y. Find x and y.',
    givenItems: [
      { label: 'Parallelogram', value: 'AD = 9, DO = 10, OC = 6', tone: 'blue' },
      { label: 'Transversal', value: 'AO = 15, OE = x, CE = y', tone: 'indigo' },
    ],
    fieldA: { label: 'x (OE)', placeholder: 'Enter x', expected: '9' },
    fieldB: { label: 'y (CE)', placeholder: 'Enter y', expected: '5.4' },
    formulaHeading: '△AOD ~ △EOC (AA similarity)',
    solutionWorking: [
      'Since AD ∥ CE, ∠DAO = ∠CEO and ∠AOD = ∠EOC ⇒ △AOD ~ △EOC.',
      'Ratio OC / DO = 6 / 10 = 0.6.',
      'x = OE = 15 × 0.6 = 9.',
      'y = CE = 9 × 0.6 = 5.4 (or 27/5).',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: 'AD ∥ CE ⇒ △AOD ~ △EOC (by AA)' },
      { stepNumber: 2, calculation: 'OE/AO = CE/AD = OC/DO = 6/10 = 0.6' },
      { stepNumber: 3, calculation: 'x = 15 × 0.6 = 9; y = 9 × 0.6 = 5.4 (27/5)' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q2
  {
    id: 'cgbse-g10-math-c11-ex4-q2',
    exerciseId: 'cgbse-g10-math-c11-ex4',
    batchNumber: 1,
    questionNumber: 2,
    shortLabel: '2',
    questionType: 'mcq',
    questionText:
      'Diagonals of trapezium ABCD (AB ∥ DC) intersect at O. If AB = 2 CD, find ar(△AOB) : ar(△COD).',
    options: [
      { id: 'opt-a', label: 'A', text: '2 : 1' },
      { id: 'opt-b', label: 'B', text: '4 : 1' },
      { id: 'opt-c', label: 'C', text: '1 : 4' },
      { id: 'opt-d', label: 'D', text: '1 : 2' },
    ],
    correctOptionId: 'opt-b',
    explanation:
      'Since AB ∥ DC, △AOB ~ △COD (AA). Therefore ar(△AOB)/ar(△COD) = (AB/CD)² = (2/1)² = 4/1 ⇒ 4 : 1.',
    steps: [
      { stepNumber: 1, calculation: 'AB ∥ DC ⇒ △AOB ~ △COD (by AA)' },
      { stepNumber: 2, calculation: 'ar(△AOB) / ar(△COD) = (AB / CD)² = 2² / 1² = 4 : 1' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q3
  {
    id: 'cgbse-g10-math-c11-ex4-q3',
    exerciseId: 'cgbse-g10-math-c11-ex4',
    batchNumber: 1,
    questionNumber: 3,
    shortLabel: '3',
    questionType: 'expression',
    questionText:
      'In right triangles △RIV ~ △BEV (∠RIV = ∠VEB = 90°), IV = 36 m, VE = 20 m, and EB = 15 m. Find the width of the river RI.',
    givenItems: [
      { label: 'IV, VE', value: '36 m, 20 m', tone: 'blue' },
      { label: 'EB', value: '15 m', tone: 'indigo' },
    ],
    answerLabel: 'Width RI (m)',
    answerPlaceholder: 'Enter width',
    unitSuffix: 'm',
    expectedAnswer: '27',
    formulaHeading: 'RI / EB = IV / VE',
    solutionWorking: [
      'Since △RIV ~ △BEV: RI / EB = IV / VE.',
      'RI / 15 = 36 / 20 ⇒ RI = 15 × 1.8 = 27 m.',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: 'RI / 15 = 36 / 20 = 9 / 5' },
      { stepNumber: 2, calculation: 'RI = 15 × (9 / 5) = 27 m' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q4 (proof)
  {
    id: 'cgbse-g10-math-c11-ex4-q4',
    exerciseId: 'cgbse-g10-math-c11-ex4',
    batchNumber: 2,
    questionNumber: 4,
    shortLabel: '4',
    questionType: 'mcq',
    questionText:
      'To prove that if the areas of two similar triangles △ABC and △PQR are equal then they are congruent, which step completes the proof?',
    options: [
      {
        id: 'opt-a',
        label: 'A',
        text: 'ar(△ABC)/ar(△PQR) = 1 = (AB/PQ)² = (BC/QR)² = (AC/PR)² ⇒ AB = PQ, BC = QR, AC = PR ⇒ congruent by SSS',
      },
      {
        id: 'opt-b',
        label: 'B',
        text: 'Equal areas automatically make any two triangles congruent even without similarity',
      },
      {
        id: 'opt-c',
        label: 'C',
        text: 'ar(△ABC) = ar(△PQR) ⇒ AB/PQ = 2 ⇒ congruent',
      },
      {
        id: 'opt-d',
        label: 'D',
        text: 'Equal areas imply equal perimeters directly without side ratios',
      },
    ],
    correctOptionId: 'opt-a',
    explanation:
      'Since the ratio of areas of similar triangles equals the square of the ratio of corresponding sides, equal areas force each side ratio to equal 1, proving congruence by SSS.',
    steps: [
      { stepNumber: 1, calculation: '△ABC ~ △PQR ⇒ ar(△ABC)/ar(△PQR) = (AB/PQ)² = (BC/QR)² = (AC/PR)²' },
      { stepNumber: 2, calculation: 'Given equal areas ⇒ ratio = 1 ⇒ AB = PQ, BC = QR, AC = PR' },
      { stepNumber: 3, calculation: 'By SSS congruence, △ABC ≅ △PQR (hence proved)' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q5 (proof)
  {
    id: 'cgbse-g10-math-c11-ex4-q5',
    exerciseId: 'cgbse-g10-math-c11-ex4',
    batchNumber: 2,
    questionNumber: 5,
    shortLabel: '5',
    questionType: 'mcq',
    questionText:
      'Given △ABC ~ △PQR with medians AA′ and PP′, which proof chain shows ar(△ABC)/ar(△PQR) = (AA′/PP′)²?',
    options: [
      {
        id: 'opt-a',
        label: 'A',
        text: 'AB/PQ = BC/QR = BA′/QP′ and ∠B = ∠Q ⇒ △ABA′ ~ △PQP′ (SAS) ⇒ AA′/PP′ = AB/PQ ⇒ ar ratio = (AA′/PP′)²',
      },
      {
        id: 'opt-b',
        label: 'B',
        text: 'AA′ = PP′ because both bisect the opposite sides',
      },
      {
        id: 'opt-c',
        label: 'C',
        text: 'ar(△ABC)/ar(△PQR) = AA′/PP′ directly without squaring',
      },
      {
        id: 'opt-d',
        label: 'D',
        text: '△ABA′ ≅ △PQP′ by RHS directly',
      },
    ],
    correctOptionId: 'opt-a',
    explanation:
      'Medians halve the opposite sides, so BC/QR = BA′/QP′ = AB/PQ with ∠B = ∠Q. Thus △ABA′ ~ △PQP′ by SAS, giving AA′/PP′ = AB/PQ and area ratio (AA′/PP′)².',
    steps: [
      { stepNumber: 1, calculation: '△ABC ~ △PQR ⇒ ∠B = ∠Q and AB/PQ = BC/QR = (2BA′)/(2QP′) = BA′/QP′' },
      { stepNumber: 2, calculation: 'By SAS: △ABA′ ~ △PQP′ ⇒ AB/PQ = AA′/PP′' },
      { stepNumber: 3, calculation: 'ar(△ABC)/ar(△PQR) = (AB/PQ)² = (AA′/PP′)² (proved)' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q6
  {
    id: 'cgbse-g10-math-c11-ex4-q6',
    exerciseId: 'cgbse-g10-math-c11-ex4',
    batchNumber: 2,
    questionNumber: 6,
    shortLabel: '6',
    questionType: 'expression',
    questionText:
      'Shahid (1.2 m tall) stands so the shadow tips of his head and a pole coincide at D, with DE = 1.6 m and DF = 4.4 m. Find the height of the pole.',
    givenItems: [
      { label: 'Shahid height', value: '1.2 m', tone: 'blue' },
      { label: 'Shadows', value: 'DE = 1.6 m, DF = 4.4 m', tone: 'indigo' },
    ],
    answerLabel: 'Height of pole (m)',
    answerPlaceholder: 'Enter height',
    unitSuffix: 'm',
    expectedAnswer: '3.3',
    formulaHeading: 'Similar right triangles: h / 1.2 = DF / DE',
    solutionWorking: [
      'By AA similarity: h / 1.2 = 4.4 / 1.6 = 2.75.',
      'h = 1.2 × 2.75 = 3.3 m.',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: 'h / 1.2 = 4.4 / 1.6 = 11 / 4 = 2.75' },
      { stepNumber: 2, calculation: 'h = 1.2 × 2.75 = 3.3 m' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q7
  {
    id: 'cgbse-g10-math-c11-ex4-q7',
    exerciseId: 'cgbse-g10-math-c11-ex4',
    batchNumber: 3,
    questionNumber: 7,
    shortLabel: '7',
    questionType: 'dual-input',
    questionText:
      'In right △ABC (∠ACB = 90°), CM ⊥ AB with CM = 12, BC = 20, MB = 16, AC = x, and AM = y. Using the similar triangles △AMC ~ △ACB and △CMB ~ △CAB, find x and y.',
    givenItems: [
      { label: 'Right △ABC', value: '∠ACB = 90°, CM ⊥ AB', tone: 'blue' },
      { label: 'Lengths', value: 'CM = 12, BC = 20, MB = 16', tone: 'indigo' },
    ],
    fieldA: { label: 'x (AC)', placeholder: 'Enter x', expected: '15' },
    fieldB: { label: 'y (AM)', placeholder: 'Enter y', expected: '9' },
    formulaHeading: 'CM² = AM · MB and AC² = AM² + CM²',
    solutionWorking: [
      'Both △AMC ~ △ACB and △CMB ~ △CAB ⇒ △AMC ~ △CMB.',
      'Altitude relation: CM² = AM · MB ⇒ 12² = 16y ⇒ 144 = 16y ⇒ y = 9.',
      'Pythagoras in △AMC: x = AC = √(9² + 12²) = √(81 + 144) = √225 = 15.',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: 'Similar triangles: △AMC ~ △ACB and △CMB ~ △CAB' },
      { stepNumber: 2, calculation: 'CM² = AM · MB ⇒ 12² = 16y ⇒ y = 144 / 16 = 9' },
      { stepNumber: 3, calculation: 'x = √(9² + 12²) = √225 = 15' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q8
  {
    id: 'cgbse-g10-math-c11-ex4-q8',
    exerciseId: 'cgbse-g10-math-c11-ex4',
    batchNumber: 3,
    questionNumber: 8,
    shortLabel: '8',
    questionType: 'mcq',
    questionText:
      '△ABC and △BDE are two equilateral triangles where D is the midpoint of BC. Find ar(△ABC) : ar(△BDE).',
    options: [
      { id: 'opt-a', label: 'A', text: '2 : 1' },
      { id: 'opt-b', label: 'B', text: '1 : 2' },
      { id: 'opt-c', label: 'C', text: '4 : 1' },
      { id: 'opt-d', label: 'D', text: '1 : 4' },
    ],
    correctOptionId: 'opt-c',
    explanation:
      'All equilateral triangles are similar. Since D is the midpoint of BC, BC/BD = 2/1, so ar(△ABC) : ar(△BDE) = 2² : 1² = 4 : 1.',
    steps: [
      { stepNumber: 1, calculation: 'All equilateral triangles are similar (60°–60°–60°)' },
      { stepNumber: 2, calculation: 'BC / BD = 2 / 1 ⇒ ar(△ABC) / ar(△BDE) = (2/1)² = 4 : 1' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q9
  {
    id: 'cgbse-g10-math-c11-ex4-q9',
    exerciseId: 'cgbse-g10-math-c11-ex4',
    batchNumber: 3,
    questionNumber: 9,
    shortLabel: '9',
    questionType: 'mcq',
    questionText:
      'For two similar triangles, 9 ar(△ABC) = 16 ar(△PQR). Find AB : PQ.',
    options: [
      { id: 'opt-a', label: 'A', text: '3 : 4' },
      { id: 'opt-b', label: 'B', text: '4 : 3' },
      { id: 'opt-c', label: 'C', text: '16 : 9' },
      { id: 'opt-d', label: 'D', text: '9 : 16' },
    ],
    correctOptionId: 'opt-b',
    explanation:
      '9 ar(△ABC) = 16 ar(△PQR) ⇒ ar(△ABC)/ar(△PQR) = 16/9 ⇒ AB/PQ = √(16/9) = 4/3 ⇒ 4 : 3.',
    steps: [
      { stepNumber: 1, calculation: 'ar(△ABC) / ar(△PQR) = 16 / 9' },
      { stepNumber: 2, calculation: 'AB / PQ = √(16 / 9) = 4 / 3 ⇒ 4 : 3' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
];

/**
 * Exercise 5: Criteria, Pythagoras & Applications (10 Qs: Q1–Q10)
 */
export const VERIFIED_SIMILARITY_EX5_QUESTIONS: InteractiveExerciseQuestion[] = [
  // Q1
  {
    id: 'cgbse-g10-math-c11-ex5-q1',
    exerciseId: 'cgbse-g10-math-c11-ex5',
    batchNumber: 1,
    questionNumber: 1,
    shortLabel: '1',
    questionType: 'mcq',
    questionText:
      'Three pairs of figures are given: (i) quadrilaterals with angles (120°, 60°, 90°, 90°) and (120°, 90°, 60°, 90°) in cyclic order; (ii) triangles with vertical angles equal and adjacent sides (12, 10) and (18, 15); (iii) two triangles with only one angle 100° known. Which pair(s) are NOT guaranteed similar?',
    options: [
      {
        id: 'opt-a',
        label: 'A',
        text: 'Pairs (i) and (iii) are not similar; only Pair (ii) is similar by SAS (12/18 = 10/15 = 2/3).',
      },
      {
        id: 'opt-b',
        label: 'B',
        text: 'Only Pair (iii) is not similar; Pairs (i) and (ii) are both similar.',
      },
      {
        id: 'opt-c',
        label: 'C',
        text: 'All three pairs are guaranteed similar.',
      },
      {
        id: 'opt-d',
        label: 'D',
        text: 'None of the pairs are guaranteed similar.',
      },
    ],
    correctOptionId: 'opt-a',
    explanation:
      'In (i) the cyclic order of angles differs (60° and 90° swapped) and side ratios are unknown; in (iii) one angle alone is insufficient. Only (ii) satisfies SAS similarity (12/18 = 10/15 = 2/3).',
    steps: [
      { stepNumber: 1, calculation: 'Pair (i): cyclic order of angles does not match ⇒ NOT guaranteed similar' },
      { stepNumber: 2, calculation: 'Pair (ii): vertical angles equal & 12/18 = 10/15 = 2/3 ⇒ Similar (SAS)' },
      { stepNumber: 3, calculation: 'Pair (iii): only one 100° angle known ⇒ NOT guaranteed similar' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q2
  {
    id: 'cgbse-g10-math-c11-ex5-q2',
    exerciseId: 'cgbse-g10-math-c11-ex5',
    batchNumber: 1,
    questionNumber: 2,
    shortLabel: '2',
    questionType: 'mcq',
    questionText:
      'Megha builds two similar kites where the larger kite’s diagonals are 1.5 times the smaller kite’s diagonals (BD = 40 cm, AC = 68 cm). Find the scale factor and the diagonals of the larger kite.',
    options: [
      { id: 'opt-a', label: 'A', text: 'Scale factor = 1.5; Larger diagonals = 60 cm and 102 cm' },
      { id: 'opt-b', label: 'B', text: 'Scale factor = 1.5; Larger diagonals = 55 cm and 98 cm' },
      { id: 'opt-c', label: 'C', text: 'Scale factor = 2.25; Larger diagonals = 90 cm and 153 cm' },
      { id: 'opt-d', label: 'D', text: 'Scale factor = 1.5; Larger diagonals = 60 cm and 100 cm' },
    ],
    correctOptionId: 'opt-a',
    explanation:
      'Linear dimensions scale by the scale factor k = 1.5: 40 × 1.5 = 60 cm and 68 × 1.5 = 102 cm.',
    steps: [
      { stepNumber: 1, calculation: 'Scale factor k = 1.5' },
      { stepNumber: 2, calculation: 'Larger diagonals: 40 × 1.5 = 60 cm and 68 × 1.5 = 102 cm' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q3 (proof)
  {
    id: 'cgbse-g10-math-c11-ex5-q3',
    exerciseId: 'cgbse-g10-math-c11-ex5',
    batchNumber: 1,
    questionNumber: 3,
    shortLabel: '3',
    questionType: 'mcq',
    questionText:
      'In right △PQR (∠P = 90°) with PM ⊥ QR, which similarity relation directly proves PM² = QM · MR?',
    options: [
      { id: 'opt-a', label: 'A', text: '△PMQ ~ △RMP (by AA) ⇒ PM/MR = QM/PM ⇒ PM² = QM · MR' },
      { id: 'opt-b', label: 'B', text: '△PMQ ≅ △RMP by SAS ⇒ PM = QM + MR' },
      { id: 'opt-c', label: 'C', text: 'PM/QR = QM/MR ⇒ PM² = QR' },
      { id: 'opt-d', label: 'D', text: 'QM = MR always in any right triangle' },
    ],
    correctOptionId: 'opt-a',
    explanation:
      'Since PM ⊥ QR and ∠P = 90°, both △PMQ and △RMP are similar to △PQR and therefore to each other. Cross-multiplying PM/MR = QM/PM yields PM² = QM · MR.',
    steps: [
      { stepNumber: 1, calculation: '∠PMQ = ∠RMP = 90° and ∠MPQ = ∠MRP (both complement ∠MQP)' },
      { stepNumber: 2, calculation: 'By AA: △PMQ ~ △RMP ⇒ PM / MR = QM / PM' },
      { stepNumber: 3, calculation: 'Cross-multiplying: PM² = QM · MR (hence proved)' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q4
  {
    id: 'cgbse-g10-math-c11-ex5-q4',
    exerciseId: 'cgbse-g10-math-c11-ex5',
    batchNumber: 1,
    questionNumber: 4,
    shortLabel: '4',
    questionType: 'mcq',
    questionText:
      'An equilateral triangle ABC has side length 2a. Find the length of each altitude.',
    options: [
      { id: 'opt-a', label: 'A', text: 'a' },
      { id: 'opt-b', label: 'B', text: '√3 a' },
      { id: 'opt-c', label: 'C', text: '2√3 a' },
      { id: 'opt-d', label: 'D', text: '√2 a' },
    ],
    correctOptionId: 'opt-b',
    explanation:
      'Altitude AM bisects base BC so BM = a. By Pythagoras: AM² = AB² − BM² = (2a)² − a² = 3a² ⇒ AM = √3 a.',
    steps: [
      { stepNumber: 1, calculation: 'In equilateral △ABC, altitude AM bisects BC ⇒ BM = a' },
      { stepNumber: 2, calculation: 'AM² = (2a)² − a² = 4a² − a² = 3a²' },
      { stepNumber: 3, calculation: 'AM = √3 a' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q5 (proof)
  {
    id: 'cgbse-g10-math-c11-ex5-q5',
    exerciseId: 'cgbse-g10-math-c11-ex5',
    batchNumber: 2,
    questionNumber: 5,
    shortLabel: '5',
    questionType: 'mcq',
    questionText:
      'In isosceles right △ABC (∠C = 90°, AC = BC), which step proves AB² = 2 AC²?',
    options: [
      { id: 'opt-a', label: 'A', text: 'By Pythagoras: AB² = AC² + BC²; substitute BC = AC to get AB² = 2 AC²' },
      { id: 'opt-b', label: 'B', text: 'AB = AC + BC = 2 AC ⇒ AB² = 2 AC²' },
      { id: 'opt-c', label: 'C', text: 'By BPT: AB² = 2 AC²' },
      { id: 'opt-d', label: 'D', text: 'AC² − BC² = AB² ⇒ AB² = 2 AC²' },
    ],
    correctOptionId: 'opt-a',
    explanation:
      'Applying Pythagoras theorem at right angle C gives AB² = AC² + BC². Since AC = BC, replacing BC with AC gives AB² = AC² + AC² = 2 AC².',
    steps: [
      { stepNumber: 1, calculation: '∠C = 90° ⇒ by Pythagoras: AB² = AC² + BC²' },
      { stepNumber: 2, calculation: 'Given AC = BC ⇒ AB² = AC² + AC² = 2 AC² (proved)' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q6 (proof)
  {
    id: 'cgbse-g10-math-c11-ex5-q6',
    exerciseId: 'cgbse-g10-math-c11-ex5',
    batchNumber: 2,
    questionNumber: 6,
    shortLabel: '6',
    questionType: 'mcq',
    questionText:
      'Given rays from O with OR′ = 2 OR, OS′ = 2 OS, and OT′ = 2 OT, which proof establishes △RST ~ △R′S′T′?',
    options: [
      {
        id: 'opt-a',
        label: 'A',
        text: '△ORS ~ △OR′S′ by SAS ⇒ R′S′ = 2 RS; similarly S′T′ = 2 ST, T′R′ = 2 TR ⇒ △R′S′T′ ~ △RST by SSS',
      },
      {
        id: 'opt-b',
        label: 'B',
        text: 'OR′ = 2 OR immediately implies ∠R = ∠R′ without checking other sides',
      },
      {
        id: 'opt-c',
        label: 'C',
        text: 'ar(△R′S′T′) = 2 ar(△RST) ⇒ △R′S′T′ ~ △RST',
      },
      {
        id: 'opt-d',
        label: 'D',
        text: 'OR′ + OS′ + OT′ = 2(OR + OS + OT) ⇒ congruent triangles',
      },
    ],
    correctOptionId: 'opt-a',
    explanation:
      'Each pair of rays shares the included angle at O and scales by 2, so SAS gives R′S′ = 2 RS, S′T′ = 2 ST, and T′R′ = 2 TR. Then SSS proves △RST ~ △R′S′T′.',
    steps: [
      { stepNumber: 1, calculation: 'OR′/OR = OS′/OS = 2 and common ∠ROS ⇒ △ORS ~ △OR′S′ (SAS) ⇒ R′S′ = 2 RS' },
      { stepNumber: 2, calculation: 'Similarly, S′T′ = 2 ST and T′R′ = 2 TR' },
      { stepNumber: 3, calculation: 'R′S′/RS = S′T′/ST = T′R′/TR = 2 ⇒ △RST ~ △R′S′T′ (SSS)' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q7 (proof)
  {
    id: 'cgbse-g10-math-c11-ex5-q7',
    exerciseId: 'cgbse-g10-math-c11-ex5',
    batchNumber: 2,
    questionNumber: 7,
    shortLabel: '7',
    questionType: 'mcq',
    questionText:
      'In right △ABC (∠C = 90°), points D and E lie on CA and CB respectively. Which step proves AE² + BD² = AB² + DE²?',
    options: [
      {
        id: 'opt-a',
        label: 'A',
        text: 'Write AE² = AC² + CE² and BD² = CD² + BC², then regroup as (AC² + BC²) + (CD² + CE²) = AB² + DE²',
      },
      {
        id: 'opt-b',
        label: 'B',
        text: 'Apply BPT to DE ∥ AB and square both sides',
      },
      {
        id: 'opt-c',
        label: 'C',
        text: 'Use AE + BD = AB + DE and square directly',
      },
      {
        id: 'opt-d',
        label: 'D',
        text: 'Substitute CD = AC/2 and CE = BC/2',
      },
    ],
    correctOptionId: 'opt-a',
    explanation:
      'Applying Pythagoras theorem in right triangles △ACE, △BCD, △ABC, and △DCE and regrouping sums directly yields AE² + BD² = AB² + DE².',
    steps: [
      { stepNumber: 1, calculation: 'In △ACE: AE² = AC² + CE²; in △BCD: BD² = CD² + BC²' },
      { stepNumber: 2, calculation: 'Add: AE² + BD² = (AC² + BC²) + (CD² + CE²)' },
      { stepNumber: 3, calculation: 'Since AC² + BC² = AB² and CD² + CE² = DE²: AE² + BD² = AB² + DE²' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q8 (proof)
  {
    id: 'cgbse-g10-math-c11-ex5-q8',
    exerciseId: 'cgbse-g10-math-c11-ex5',
    batchNumber: 3,
    questionNumber: 8,
    shortLabel: '8',
    questionType: 'mcq',
    questionText:
      'In △ACB (∠ACB = 90°) with CD ⊥ AB, which similarity chain proves BC² / AC² = BD / AD?',
    options: [
      {
        id: 'opt-a',
        label: 'A',
        text: '△ADC ~ △CDB ~ △ACB ⇒ BC² = BD · AB and AC² = AD · AB ⇒ dividing gives BC²/AC² = BD/AD',
      },
      {
        id: 'opt-b',
        label: 'B',
        text: 'BC/AC = BD/AD directly without squaring',
      },
      {
        id: 'opt-c',
        label: 'C',
        text: 'CD² = BD + AD ⇒ BC²/AC² = BD/AD',
      },
      {
        id: 'opt-d',
        label: 'D',
        text: '△ADC ≅ △CDB ⇒ BD = AD',
      },
    ],
    correctOptionId: 'opt-a',
    explanation:
      'Since ∠ACD + ∠CAD = 90°, we have △ADC ~ △CDB ~ △ACB. Thus BC² = BD·AB and AC² = AD·AB, and dividing cancels AB to give BC²/AC² = BD/AD.',
    steps: [
      { stepNumber: 1, calculation: '∠ACD + ∠CAD = 90° ⇒ △ADC ~ △CDB ~ △ACB (AA)' },
      { stepNumber: 2, calculation: 'From △CDB ~ △ACB: BC² = BD · AB; from △ADC ~ △ACB: AC² = AD · AB' },
      { stepNumber: 3, calculation: 'Divide: BC² / AC² = (BD · AB) / (AD · AB) = BD / AD (proved)' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q9
  {
    id: 'cgbse-g10-math-c11-ex5-q9',
    exerciseId: 'cgbse-g10-math-c11-ex5',
    batchNumber: 3,
    questionNumber: 9,
    shortLabel: '9',
    questionType: 'dual-input',
    questionText:
      'Earth’s diameter is ~8,000 miles, the Sun’s diameter is ~8,64,000 miles, and the Earth–Sun distance is ~92 million miles (92 × 10⁶ miles). If Earth is drawn as a 1 inch diameter circle on paper, find the Sun’s diameter and the Earth–Sun distance on paper.',
    givenItems: [
      { label: 'Scale', value: '8,000 miles = 1 inch', tone: 'blue' },
      { label: 'Sun / Distance', value: '8,64,000 mi / 92 × 10⁶ mi', tone: 'indigo' },
    ],
    fieldA: { label: 'Sun diameter (inches)', placeholder: 'Enter diameter', expected: '108', unitSuffix: 'inches' },
    fieldB: { label: 'Earth–Sun distance (inches)', placeholder: 'Enter distance', expected: '11500', unitSuffix: 'inches' },
    formulaHeading: 'Paper length = Actual miles ÷ 8,000',
    solutionWorking: [
      'Scale: 1 inch = 8,000 miles.',
      'Sun diameter = 864,000 / 8,000 = 108 inches.',
      'Earth–Sun distance = 92,000,000 / 8,000 = 11,500 inches.',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: 'Sun diameter = 864,000 ÷ 8,000 = 108 inches' },
      { stepNumber: 2, calculation: 'Earth–Sun distance = 92,000,000 ÷ 8,000 = 11,500 inches' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q10
  {
    id: 'cgbse-g10-math-c11-ex5-q10',
    exerciseId: 'cgbse-g10-math-c11-ex5',
    batchNumber: 3,
    questionNumber: 10,
    shortLabel: '10',
    questionType: 'mcq',
    questionText:
      'If the perimeters of two regular hexagons are in the ratio 5 : 4, find the ratio of their corresponding sides.',
    options: [
      { id: 'opt-a', label: 'A', text: '25 : 16' },
      { id: 'opt-b', label: 'B', text: '5 : 4' },
      { id: 'opt-c', label: 'C', text: '4 : 5' },
      { id: 'opt-d', label: 'D', text: '√5 : 2' },
    ],
    correctOptionId: 'opt-b',
    explanation:
      'For two regular hexagons with side lengths s₁ and s₂, P₁/P₂ = (6s₁)/(6s₂) = s₁/s₂ = 5/4 ⇒ 5 : 4.',
    steps: [
      { stepNumber: 1, calculation: 'P₁ = 6s₁, P₂ = 6s₂' },
      { stepNumber: 2, calculation: 's₁ / s₂ = P₁ / P₂ = 5 / 4 ⇒ 5 : 4' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
];
