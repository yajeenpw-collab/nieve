/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {
  InteractiveExerciseQuestion,
  PolynomialExerciseInfo,
} from './cgbseClass10MathPolynomialsData';

export const CIRCLES_CHAPTER_ID = 'cgbse-g10-math-c12';

export const CIRCLES_STORAGE_KEY_PREFIX =
  'nieve_cgbse_g10_math_circles_questions_';

export const CIRCLES_EXERCISES: PolynomialExerciseInfo[] = [
  {
    id: 'cgbse-g10-math-c12-ex1',
    exerciseNumber: 1,
    title: 'Exercise 1: Chords & Perpendicular from Centre',
    description:
      'Using the perpendicular from the centre to a chord to calculate chord lengths, radii, and congruence proofs.',
  },
  {
    id: 'cgbse-g10-math-c12-ex2',
    exerciseNumber: 2,
    title: 'Exercise 2: Equal Chords & Distance from Centre',
    description:
      'Applying equidistance of equal chords from the centre to parallel chords, internally touching circles, and proofs.',
  },
  {
    id: 'cgbse-g10-math-c12-ex3',
    exerciseNumber: 3,
    title: 'Exercise 3: Angles Subtended by Arcs & Chords',
    description:
      'Using central-angle and inscribed-angle theorems, angles in a semicircle, and same-segment relations.',
  },
  {
    id: 'cgbse-g10-math-c12-ex4',
    exerciseNumber: 4,
    title: 'Exercise 4: Cyclic Quadrilaterals',
    description:
      'Solving interior/exterior angle problems and proving cyclic properties using supplementary opposite angles.',
  },
  {
    id: 'cgbse-g10-math-c12-ex5',
    exerciseNumber: 5,
    title: 'Exercise 5: Tangents to a Circle',
    description:
      'Applying tangent-radius perpendicularity, equal external tangents, and classic tangent geometry proofs.',
  },
];

/**
 * Exercise 1: Chords & Perpendicular from Centre (8 Qs: Q1(i)–(ii), Q2(i)–(ii), Q3–Q6)
 */
export const VERIFIED_CIRCLES_EX1_QUESTIONS: InteractiveExerciseQuestion[] = [
  {
    id: 'cgbse-g10-math-c12-ex1-q1-1',
    exerciseId: 'cgbse-g10-math-c12-ex1',
    batchNumber: 1,
    questionNumber: 1,
    shortLabel: '1(i)',
    questionType: 'expression',
    questionText:
      'Find the length of a chord of a circle of radius 13 cm whose distance from the centre is 12 cm.',
    givenItems: [
      { label: 'Radius (r)', value: '13 cm', tone: 'blue' },
      { label: 'Distance (OM)', value: '12 cm', tone: 'indigo' },
    ],
    answerLabel: 'Chord length (cm)',
    answerPlaceholder: 'Enter length',
    unitSuffix: 'cm',
    expectedAnswer: '10',
    formulaHeading: 'Perpendicular from centre bisects the chord',
    solutionWorking: [
      'Let M be the foot of the perpendicular from centre O to chord AB.',
      'In right △OMA: AM² = OA² − OM² = 13² − 12² = 169 − 144 = 25 ⇒ AM = 5 cm.',
      'AB = 2 × AM = 2 × 5 = 10 cm.',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: 'AM² = 13² − 12² = 169 − 144 = 25' },
      { stepNumber: 2, calculation: 'AM = √25 = 5 cm' },
      { stepNumber: 3, calculation: 'AB = 2 × AM = 10 cm' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  {
    id: 'cgbse-g10-math-c12-ex1-q1-2',
    exerciseId: 'cgbse-g10-math-c12-ex1',
    batchNumber: 1,
    questionNumber: 2,
    shortLabel: '1(ii)',
    questionType: 'expression',
    questionText:
      'Find the length of a chord of a circle of radius 15 cm whose distance from the centre is 9 cm.',
    givenItems: [
      { label: 'Radius (r)', value: '15 cm', tone: 'blue' },
      { label: 'Distance (OM)', value: '9 cm', tone: 'indigo' },
    ],
    answerLabel: 'Chord length (cm)',
    answerPlaceholder: 'Enter length',
    unitSuffix: 'cm',
    expectedAnswer: '24',
    formulaHeading: 'Perpendicular from centre bisects the chord',
    solutionWorking: [
      'AM = √(15² − 9²) = √(225 − 81) = √144 = 12 cm.',
      'AB = 2 × AM = 2 × 12 = 24 cm.',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: 'AM = √(225 − 81) = √144 = 12 cm' },
      { stepNumber: 2, calculation: 'AB = 2 × 12 = 24 cm' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  {
    id: 'cgbse-g10-math-c12-ex1-q2-1',
    exerciseId: 'cgbse-g10-math-c12-ex1',
    batchNumber: 1,
    questionNumber: 3,
    shortLabel: '2(i)',
    questionType: 'expression',
    questionText:
      'Find the radius of a circle if a chord of length 8 cm is at a distance of 3 cm from the centre.',
    givenItems: [
      { label: 'Chord length', value: '8 cm', tone: 'blue' },
      { label: 'Distance (OM)', value: '3 cm', tone: 'indigo' },
    ],
    answerLabel: 'Radius (cm)',
    answerPlaceholder: 'Enter radius',
    unitSuffix: 'cm',
    expectedAnswer: '5',
    formulaHeading: 'r² = (chord / 2)² + d²',
    solutionWorking: [
      'Half-chord AM = 8 / 2 = 4 cm.',
      'r = √(4² + 3²) = √(16 + 9) = √25 = 5 cm.',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: 'AM = 8 ÷ 2 = 4 cm' },
      { stepNumber: 2, calculation: 'r = √(4² + 3²) = √25 = 5 cm' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  {
    id: 'cgbse-g10-math-c12-ex1-q2-2',
    exerciseId: 'cgbse-g10-math-c12-ex1',
    batchNumber: 1,
    questionNumber: 4,
    shortLabel: '2(ii)',
    questionType: 'expression',
    questionText:
      'Find the radius of a circle if a chord of length 14 cm is at a distance of 24 cm from the centre.',
    givenItems: [
      { label: 'Chord length', value: '14 cm', tone: 'blue' },
      { label: 'Distance (OM)', value: '24 cm', tone: 'indigo' },
    ],
    answerLabel: 'Radius (cm)',
    answerPlaceholder: 'Enter radius',
    unitSuffix: 'cm',
    expectedAnswer: '25',
    formulaHeading: 'r² = (chord / 2)² + d²',
    solutionWorking: [
      'Half-chord AM = 14 / 2 = 7 cm.',
      'r = √(7² + 24²) = √(49 + 576) = √625 = 25 cm.',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: 'AM = 14 ÷ 2 = 7 cm' },
      { stepNumber: 2, calculation: 'r = √(7² + 24²) = √625 = 25 cm' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  {
    id: 'cgbse-g10-math-c12-ex1-q3',
    exerciseId: 'cgbse-g10-math-c12-ex1',
    batchNumber: 2,
    questionNumber: 5,
    shortLabel: '3',
    questionType: 'expression',
    questionText:
      'Diameter PQ = 10 cm of a circle is perpendicular to chord MN at R with PR = 2 cm. Find the length of chord MN.',
    givenItems: [
      { label: 'Diameter PQ', value: '10 cm', tone: 'blue' },
      { label: 'PR', value: '2 cm', tone: 'indigo' },
    ],
    answerLabel: 'Length of MN (cm)',
    answerPlaceholder: 'Enter length',
    unitSuffix: 'cm',
    expectedAnswer: '8',
    formulaHeading: 'OR = r − PR; RM² = r² − OR²',
    solutionWorking: [
      'Radius r = OP = OM = 10 / 2 = 5 cm.',
      'Since R lies on OP: OR = OP − PR = 5 − 2 = 3 cm.',
      'In right △ORM: RM = √(5² − 3²) = √16 = 4 cm.',
      'MN = 2 × RM = 2 × 4 = 8 cm.',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: 'r = 10 ÷ 2 = 5 cm' },
      { stepNumber: 2, calculation: 'OR = 5 − 2 = 3 cm' },
      { stepNumber: 3, calculation: 'RM = √(5² − 3²) = 4 cm ⇒ MN = 2 × 4 = 8 cm' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  {
    id: 'cgbse-g10-math-c12-ex1-q4',
    exerciseId: 'cgbse-g10-math-c12-ex1',
    batchNumber: 2,
    questionNumber: 6,
    shortLabel: '4',
    questionType: 'expression',
    questionText:
      'Chord AB = 18 cm has perpendicular bisector PQ (diameter) meeting AB at M. If MQ = 3 cm, find the radius of the circle.',
    givenItems: [
      { label: 'Chord AB', value: '18 cm', tone: 'blue' },
      { label: 'MQ', value: '3 cm', tone: 'indigo' },
    ],
    answerLabel: 'Radius (cm)',
    answerPlaceholder: 'Enter radius',
    unitSuffix: 'cm',
    expectedAnswer: '15',
    formulaHeading: 'r² = AM² + (r − MQ)²',
    solutionWorking: [
      'AM = AB / 2 = 9 cm and OM = OQ − MQ = r − 3.',
      'In right △OMA: r² = 9² + (r − 3)² = 81 + r² − 6r + 9.',
      '6r = 90 ⇒ r = 15 cm.',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: 'AM = 18 ÷ 2 = 9 cm; OM = r − 3' },
      { stepNumber: 2, calculation: 'r² = 9² + (r − 3)² ⇒ r² = 81 + r² − 6r + 9' },
      { stepNumber: 3, calculation: '6r = 90 ⇒ r = 15 cm' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  {
    id: 'cgbse-g10-math-c12-ex1-q5',
    exerciseId: 'cgbse-g10-math-c12-ex1',
    batchNumber: 2,
    questionNumber: 7,
    shortLabel: '5',
    questionType: 'mcq',
    questionText:
      'In a circle with centre O, PQ and QR are two chords such that ∠PQO = ∠OQR = 55°. Which congruence step proves that PQ = QR?',
    options: [
      {
        id: 'opt-a',
        label: 'A',
        text: 'Radii OP = OQ = OR ⇒ ∠OPQ = ∠ORQ = 55° and ∠POQ = ∠ROQ = 70° ⇒ △OPQ ≅ △ORQ (SAS/AAS) ⇒ PQ = QR',
      },
      {
        id: 'opt-b',
        label: 'B',
        text: 'Since ∠PQO = ∠OQR, PQ and QR are automatically diameters so PQ = QR',
      },
      {
        id: 'opt-c',
        label: 'C',
        text: 'By Pythagoras theorem, OP² + OQ² = OR² ⇒ PQ = QR',
      },
      {
        id: 'opt-d',
        label: 'D',
        text: '△OPQ ~ △ORQ by AA gives PQ = QR without checking radii',
      },
    ],
    correctOptionId: 'opt-a',
    explanation:
      'Because OP = OQ = OR (radii), triangles △OPQ and △ORQ are isosceles with base angles 55°, so ∠POQ = ∠ROQ = 70°. By SAS (or AAS), △OPQ ≅ △ORQ, giving PQ = QR.',
    steps: [
      { stepNumber: 1, calculation: 'OP = OQ = OR (radii of the same circle)' },
      { stepNumber: 2, calculation: 'In △OPQ and △ORQ: ∠OPQ = ∠PQO = 55° and ∠ORQ = ∠OQR = 55°' },
      { stepNumber: 3, calculation: 'Angle sum gives ∠POQ = ∠ROQ = 180° − 110° = 70°' },
      { stepNumber: 4, calculation: '△OPQ ≅ △ORQ (by SAS or AAS) ⇒ PQ = QR (CPCT)' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  {
    id: 'cgbse-g10-math-c12-ex1-q6',
    exerciseId: 'cgbse-g10-math-c12-ex1',
    batchNumber: 2,
    questionNumber: 8,
    shortLabel: '6',
    questionType: 'mcq',
    questionText:
      'In a circle with centre O, AB and AC are two equal chords, OD ⊥ AB (D on AB), and OE ⊥ AC (E on AC). Which step proves that △ADE is an isosceles triangle?',
    options: [
      {
        id: 'opt-a',
        label: 'A',
        text: 'Perpendicular from O bisects each chord, so AD = (1/2)AB and AE = (1/2)AC; since AB = AC, AD = AE',
      },
      {
        id: 'opt-b',
        label: 'B',
        text: '∠D = ∠E = 90° implies △ADE is always equilateral',
      },
      {
        id: 'opt-c',
        label: 'C',
        text: 'OD = OA and OE = OA implies AD = AE directly',
      },
      {
        id: 'opt-d',
        label: 'D',
        text: 'DE = AB = AC implies △ADE is isosceles',
      },
    ],
    correctOptionId: 'opt-a',
    explanation:
      'The perpendicular from the centre bisects a chord, so D bisects AB and E bisects AC. Equal chords AB = AC therefore have equal halves AD = AE, proving △ADE is isosceles.',
    steps: [
      { stepNumber: 1, calculation: 'OD ⊥ AB ⇒ D is midpoint of AB ⇒ AD = (1/2)AB' },
      { stepNumber: 2, calculation: 'OE ⊥ AC ⇒ E is midpoint of AC ⇒ AE = (1/2)AC' },
      { stepNumber: 3, calculation: 'Since AB = AC, AD = AE ⇒ △ADE is an isosceles triangle (proved)' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
];

/**
 * Exercise 2: Equal Chords & Distance from Centre (5 Qs: Q1–Q5)
 */
export const VERIFIED_CIRCLES_EX2_QUESTIONS: InteractiveExerciseQuestion[] = [
  {
    id: 'cgbse-g10-math-c12-ex2-q1',
    exerciseId: 'cgbse-g10-math-c12-ex2',
    batchNumber: 1,
    questionNumber: 1,
    shortLabel: '1',
    questionType: 'mcq',
    questionText:
      'Two chords AB and AC of a circle are equal. Which proof shows that the centre O lies on the angle bisector of ∠BAC?',
    options: [
      {
        id: 'opt-a',
        label: 'A',
        text: 'Draw OM ⊥ AC, ON ⊥ AB; equal chords give OM = ON and AM = AN with common OA ⇒ △AOM ≅ △AON ⇒ ∠OAM = ∠OAN',
      },
      {
        id: 'opt-b',
        label: 'B',
        text: 'Every circle centre lies on the bisector of any angle even when AB ≠ AC',
      },
      {
        id: 'opt-c',
        label: 'C',
        text: 'AB = AC implies BC is a diameter passing through O',
      },
      {
        id: 'opt-d',
        label: 'D',
        text: 'OM + ON = OA proves ∠OAM = ∠OAN',
      },
    ],
    correctOptionId: 'opt-a',
    explanation:
      'Equal chords are equidistant from the centre (OM = ON) and have equal halves (AM = AN). With common hypotenuse OA, △AOM ≅ △AON (SSS/RHS), so ∠OAM = ∠OAN.',
    steps: [
      { stepNumber: 1, calculation: 'Draw OM ⊥ AC and ON ⊥ AB; since AB = AC, OM = ON (equidistant)' },
      { stepNumber: 2, calculation: 'AM = (1/2)AC = (1/2)AB = AN and OA = OA (common)' },
      { stepNumber: 3, calculation: '△AOM ≅ △AON (by SSS or RHS) ⇒ ∠OAM = ∠OAN (CPCT)' },
      { stepNumber: 4, calculation: 'Hence O lies on the angle bisector of ∠BAC (proved)' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  {
    id: 'cgbse-g10-math-c12-ex2-q2',
    exerciseId: 'cgbse-g10-math-c12-ex2',
    batchNumber: 1,
    questionNumber: 2,
    shortLabel: '2',
    questionType: 'expression',
    questionText:
      'Two parallel chords of lengths 10 cm and 24 cm lie on opposite sides of the centre of a circle, 17 cm apart. Find the diameter of the circle.',
    givenItems: [
      { label: 'Chords', value: '10 cm & 24 cm', tone: 'blue' },
      { label: 'Distance apart', value: '17 cm (opposite sides)', tone: 'indigo' },
    ],
    answerLabel: 'Diameter (cm)',
    answerPlaceholder: 'Enter diameter',
    unitSuffix: 'cm',
    expectedAnswer: '26',
    formulaHeading: 'x² + 12² = (17 − x)² + 5²',
    solutionWorking: [
      'Let the distance of the 24 cm chord from O be x cm; then the 10 cm chord is (17 − x) cm from O.',
      'Half-chords are 12 cm and 5 cm. Equating r²: x² + 12² = (17 − x)² + 5².',
      'x² + 144 = 289 − 34x + x² + 25 ⇒ 34x = 170 ⇒ x = 5 cm.',
      'r = √(5² + 12²) = √169 = 13 cm ⇒ Diameter = 2 × 13 = 26 cm.',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: 'x² + 12² = (17 − x)² + 5² ⇒ 34x = 170 ⇒ x = 5 cm' },
      { stepNumber: 2, calculation: 'r = √(5² + 12²) = √169 = 13 cm' },
      { stepNumber: 3, calculation: 'Diameter = 2 × 13 = 26 cm' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  {
    id: 'cgbse-g10-math-c12-ex2-q3',
    exerciseId: 'cgbse-g10-math-c12-ex2',
    batchNumber: 1,
    questionNumber: 3,
    shortLabel: '3',
    questionType: 'mcq',
    questionText:
      'Chords AB and CD of a circle with centre O intersect at P, and PO bisects ∠APD. Which proof establishes AB = CD?',
    options: [
      {
        id: 'opt-a',
        label: 'A',
        text: 'Draw OM ⊥ AB, ON ⊥ CD ⇒ △OMP ≅ △ONP (AAS) ⇒ OM = ON ⇒ equidistant chords are equal (AB = CD)',
      },
      {
        id: 'opt-b',
        label: 'B',
        text: 'Since PO bisects ∠APD, P must be the centre O so AB = CD',
      },
      {
        id: 'opt-c',
        label: 'C',
        text: 'PA = PC directly implies AB = CD by SSS',
      },
      {
        id: 'opt-d',
        label: 'D',
        text: '∠OMP = ∠ONP = 90° implies MP + NP = AB',
      },
    ],
    correctOptionId: 'opt-a',
    explanation:
      'Dropping perpendiculars OM ⊥ AB and ON ⊥ CD gives △OMP ≅ △ONP by AAS (two angles and common hypotenuse OP). Thus OM = ON, and chords equidistant from the centre are equal.',
    steps: [
      { stepNumber: 1, calculation: 'Draw OM ⊥ AB and ON ⊥ CD' },
      { stepNumber: 2, calculation: 'In △OMP and △ONP: ∠OMP = ∠ONP = 90°, ∠OPM = ∠OPN, OP = OP' },
      { stepNumber: 3, calculation: '△OMP ≅ △ONP (by AAS) ⇒ OM = ON (CPCT)' },
      { stepNumber: 4, calculation: 'Chords equidistant from the centre are equal ⇒ AB = CD (proved)' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  {
    id: 'cgbse-g10-math-c12-ex2-q4',
    exerciseId: 'cgbse-g10-math-c12-ex2',
    batchNumber: 1,
    questionNumber: 4,
    shortLabel: '4',
    questionType: 'expression',
    questionText:
      'Two circles with centres O and C and radii 13 cm and 3 cm touch internally at P. The perpendicular bisector of OC meets OC at D and cuts the larger circle at A and B. Find the length of AB.',
    givenItems: [
      { label: 'Radii', value: '13 cm & 3 cm', tone: 'blue' },
      { label: 'Contact', value: 'Internal at P', tone: 'indigo' },
    ],
    answerLabel: 'Length of AB (cm)',
    answerPlaceholder: 'Enter length',
    unitSuffix: 'cm',
    expectedAnswer: '24',
    formulaHeading: 'OC = R − r; OD = OC / 2; AD = √(R² − OD²)',
    solutionWorking: [
      'For internally touching circles: OC = 13 − 3 = 10 cm.',
      'Since AB bisects OC perpendicularly at D: OD = 10 / 2 = 5 cm.',
      'In right △ODA: AD = √(13² − 5²) = √(169 − 25) = √144 = 12 cm.',
      'AB = 2 × AD = 2 × 12 = 24 cm.',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: 'OC = 13 − 3 = 10 cm ⇒ OD = 5 cm' },
      { stepNumber: 2, calculation: 'AD = √(13² − 5²) = √144 = 12 cm' },
      { stepNumber: 3, calculation: 'AB = 2 × 12 = 24 cm' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  {
    id: 'cgbse-g10-math-c12-ex2-q5',
    exerciseId: 'cgbse-g10-math-c12-ex2',
    batchNumber: 1,
    questionNumber: 5,
    shortLabel: '5',
    questionType: 'mcq',
    questionText:
      'Equal chords AB and CD of a circle with centre O intersect at right angles at E. If P and Q are midpoints of AB and CD, which proof shows that OPEQ is a square?',
    options: [
      {
        id: 'opt-a',
        label: 'A',
        text: '∠OPE = ∠OQE = ∠PEQ = 90° ⇒ ∠POQ = 90° (rectangle); equal chords ⇒ OP = OQ (adjacent sides equal) ⇒ square',
      },
      {
        id: 'opt-b',
        label: 'B',
        text: 'PE = QE automatically makes OPEQ a square without checking OP and OQ',
      },
      {
        id: 'opt-c',
        label: 'C',
        text: 'OP = OE = OQ proves OPEQ is a rhombus only',
      },
      {
        id: 'opt-d',
        label: 'D',
        text: 'AB ⊥ CD implies O lies at E so OPEQ degenerates',
      },
    ],
    correctOptionId: 'opt-a',
    explanation:
      'Line from centre to chord midpoint is perpendicular to the chord, so ∠OPE = ∠OQE = 90°. Combined with ∠PEQ = 90°, ∠POQ = 90° (rectangle). Equal chords are equidistant, so OP = OQ, making OPEQ a square.',
    steps: [
      { stepNumber: 1, calculation: 'P, Q midpoints ⇒ OP ⊥ AB, OQ ⊥ CD ⇒ ∠OPE = ∠OQE = 90°' },
      { stepNumber: 2, calculation: 'Given ∠PEQ = 90° ⇒ ∠POQ = 360° − 270° = 90° ⇒ OPEQ is a rectangle' },
      { stepNumber: 3, calculation: 'Equal chords AB = CD ⇒ equidistant ⇒ OP = OQ' },
      { stepNumber: 4, calculation: 'A rectangle with equal adjacent sides is a square (proved)' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
];

/**
 * Exercise 3: Angles Subtended by Arcs & Chords (8 Qs: Q1–Q8)
 */
export const VERIFIED_CIRCLES_EX3_QUESTIONS: InteractiveExerciseQuestion[] = [
  {
    id: 'cgbse-g10-math-c12-ex3-q1',
    exerciseId: 'cgbse-g10-math-c12-ex3',
    batchNumber: 1,
    questionNumber: 1,
    shortLabel: '1',
    questionType: 'expression',
    questionText:
      'In a circle with centre O and chord PQ, a point R on the major arc satisfies ∠PRQ = 50°. Find ∠OPQ.',
    givenItems: [
      { label: '∠PRQ', value: '50°', tone: 'blue' },
      { label: 'OP = OQ', value: 'Radii', tone: 'indigo' },
    ],
    answerLabel: '∠OPQ (°)',
    answerPlaceholder: 'Enter angle',
    unitSuffix: '°',
    expectedAnswer: '40',
    formulaHeading: 'Central angle = 2 × inscribed angle',
    solutionWorking: [
      '∠POQ = 2 × ∠PRQ = 2 × 50° = 100°.',
      'In isosceles △OPQ (OP = OQ): ∠OPQ = ∠OQP = (180° − 100°) / 2 = 40°.',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: '∠POQ = 2 × 50° = 100°' },
      { stepNumber: 2, calculation: 'OP = OQ ⇒ ∠OPQ = (180° − 100°) ÷ 2 = 40°' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  {
    id: 'cgbse-g10-math-c12-ex3-q2',
    exerciseId: 'cgbse-g10-math-c12-ex3',
    batchNumber: 1,
    questionNumber: 2,
    shortLabel: '2',
    questionType: 'expression',
    questionText:
      'In a circle with centre O, points A, B, P lie on the circle, chord AP intersects radius OB at Q, ∠AOB = 50°, and ∠PQB = 75°. Find ∠PBO.',
    givenItems: [
      { label: '∠AOB', value: '50°', tone: 'blue' },
      { label: '∠PQB', value: '75°', tone: 'indigo' },
    ],
    answerLabel: '∠PBO (°)',
    answerPlaceholder: 'Enter angle',
    unitSuffix: '°',
    expectedAnswer: '80',
    formulaHeading: 'Vertically opposite angles & isosceles triangles',
    solutionWorking: [
      'Vertically opposite angles: ∠OQA = ∠PQB = 75°.',
      'In △OAQ: ∠OAP = 180° − (50° + 75°) = 55°.',
      'In isosceles △OAP (OA = OP): ∠OPA = 55° ⇒ ∠AOP = 180° − 110° = 70°.',
      '∠BOP = ∠AOP − ∠AOB = 70° − 50° = 20°.',
      'In isosceles △OPB (OP = OB): ∠PBO = (180° − 20°) / 2 = 80°.',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: '∠OQA = ∠PQB = 75° ⇒ ∠OAP = 180° − (50° + 75°) = 55°' },
      { stepNumber: 2, calculation: 'OA = OP ⇒ ∠AOP = 180° − 2(55°) = 70°' },
      { stepNumber: 3, calculation: '∠BOP = 70° − 50° = 20°' },
      { stepNumber: 4, calculation: 'OP = OB ⇒ ∠PBO = (180° − 20°) ÷ 2 = 80°' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  {
    id: 'cgbse-g10-math-c12-ex3-q3',
    exerciseId: 'cgbse-g10-math-c12-ex3',
    batchNumber: 1,
    questionNumber: 3,
    shortLabel: '3',
    questionType: 'expression',
    questionText:
      'In a circle with centre O and diameter AB, point C lies on the circle with ∠AOC = 70°. Find x = ∠OCB.',
    givenItems: [
      { label: 'Diameter', value: 'AB', tone: 'blue' },
      { label: '∠AOC', value: '70°', tone: 'indigo' },
    ],
    answerLabel: 'x = ∠OCB (°)',
    answerPlaceholder: 'Enter angle',
    unitSuffix: '°',
    expectedAnswer: '35',
    formulaHeading: 'Inscribed angle = (1/2) central angle',
    solutionWorking: [
      '∠ABC = (1/2) × ∠AOC = 70° / 2 = 35°.',
      'Since OB = OC (radii), ∠OCB = ∠ABC = 35°.',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: '∠ABC = 70° ÷ 2 = 35°' },
      { stepNumber: 2, calculation: 'OB = OC ⇒ x = ∠OCB = 35°' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  {
    id: 'cgbse-g10-math-c12-ex3-q4',
    exerciseId: 'cgbse-g10-math-c12-ex3',
    batchNumber: 1,
    questionNumber: 4,
    shortLabel: '4',
    questionType: 'expression',
    questionText:
      'In a circle with centre O and diameter PQ, points R and S lie on the circle with ∠POR = 130°. Find x = ∠RSQ.',
    givenItems: [
      { label: 'Diameter', value: 'PQ', tone: 'blue' },
      { label: '∠POR', value: '130°', tone: 'indigo' },
    ],
    answerLabel: 'x = ∠RSQ (°)',
    answerPlaceholder: 'Enter angle',
    unitSuffix: '°',
    expectedAnswer: '25',
    formulaHeading: 'Linear pair on diameter PQ',
    solutionWorking: [
      '∠ROQ = 180° − ∠POR = 180° − 130° = 50°.',
      'By central-angle theorem on arc RQ: x = ∠RSQ = (1/2) × ∠ROQ = 25°.',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: '∠ROQ = 180° − 130° = 50°' },
      { stepNumber: 2, calculation: 'x = ∠RSQ = 50° ÷ 2 = 25°' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  {
    id: 'cgbse-g10-math-c12-ex3-q5',
    exerciseId: 'cgbse-g10-math-c12-ex3',
    batchNumber: 2,
    questionNumber: 5,
    shortLabel: '5',
    questionType: 'expression',
    questionText:
      'Points A, B, C, D lie on a circle with ∠ADB = 45° and ∠BAC = 60°. Find x = ∠ABC.',
    givenItems: [
      { label: '∠ADB', value: '45°', tone: 'blue' },
      { label: '∠BAC', value: '60°', tone: 'indigo' },
    ],
    answerLabel: 'x = ∠ABC (°)',
    answerPlaceholder: 'Enter angle',
    unitSuffix: '°',
    expectedAnswer: '75',
    formulaHeading: 'Angles in the same segment are equal',
    solutionWorking: [
      'Angles subtended by arc AB in the same segment: ∠ACB = ∠ADB = 45°.',
      'In △ABC: x = ∠ABC = 180° − (60° + 45°) = 75°.',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: '∠ACB = ∠ADB = 45° (same segment)' },
      { stepNumber: 2, calculation: 'x = 180° − (60° + 45°) = 75°' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  {
    id: 'cgbse-g10-math-c12-ex3-q6',
    exerciseId: 'cgbse-g10-math-c12-ex3',
    batchNumber: 2,
    questionNumber: 6,
    shortLabel: '6',
    questionType: 'expression',
    questionText:
      'In a circle with centre O, minor ∠AOC = 120° and point B lies on the minor arc AC. Find ∠ABC.',
    givenItems: [
      { label: 'Minor ∠AOC', value: '120°', tone: 'blue' },
      { label: 'Point B', value: 'On minor arc AC', tone: 'indigo' },
    ],
    answerLabel: '∠ABC (°)',
    answerPlaceholder: 'Enter angle',
    unitSuffix: '°',
    expectedAnswer: '120',
    formulaHeading: '∠ABC = (1/2) × reflex ∠AOC',
    solutionWorking: [
      'Reflex ∠AOC = 360° − 120° = 240°.',
      '∠ABC = (1/2) × reflex ∠AOC = 240° / 2 = 120°.',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: 'Reflex ∠AOC = 360° − 120° = 240°' },
      { stepNumber: 2, calculation: '∠ABC = 240° ÷ 2 = 120°' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  {
    id: 'cgbse-g10-math-c12-ex3-q7',
    exerciseId: 'cgbse-g10-math-c12-ex3',
    batchNumber: 2,
    questionNumber: 7,
    shortLabel: '7',
    questionType: 'expression',
    questionText:
      'In a circle with centre O, diameters AC and BD intersect at O and ∠DBC = 50°. Find x = ∠DOA (and review the proof that AD ∥ BC in the solution steps).',
    givenItems: [
      { label: 'Diameters', value: 'AC & BD at O', tone: 'blue' },
      { label: '∠DBC', value: '50°', tone: 'indigo' },
    ],
    answerLabel: 'x = ∠DOA (°)',
    answerPlaceholder: 'Enter angle',
    unitSuffix: '°',
    expectedAnswer: '80',
    formulaHeading: 'Same-segment angles & alternate interior angles',
    solutionWorking: [
      'Angles subtended by arc DC in the same segment: ∠DAO = ∠DBC = 50°.',
      'In isosceles △DOA (OD = OA): ∠ADO = ∠DAO = 50°.',
      'Hence x = ∠DOA = 180° − (50° + 50°) = 80°.',
      'Proof of AD ∥ BC: Alternate interior angles ∠ADO and ∠DBC (with transversal BD) are both 50°, so AD ∥ BC.',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: '∠DAO = ∠DBC = 50° (same segment on arc DC)' },
      { stepNumber: 2, calculation: 'OD = OA ⇒ ∠ADO = ∠DAO = 50°' },
      { stepNumber: 3, calculation: 'x = ∠DOA = 180° − (50° + 50°) = 80°' },
      { stepNumber: 4, calculation: 'Proof: Alternate interior angles ∠ADO = ∠DBC = 50° ⇒ AD ∥ BC' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  {
    id: 'cgbse-g10-math-c12-ex3-q8',
    exerciseId: 'cgbse-g10-math-c12-ex3',
    batchNumber: 2,
    questionNumber: 8,
    shortLabel: '8',
    questionType: 'expression',
    questionText:
      'In a circle with centre O and diameter BC, point A lies on the circle and OD ⊥ AB with OD = 5 cm. Find AC.',
    givenItems: [
      { label: 'Diameter', value: 'BC', tone: 'blue' },
      { label: 'OD (⊥ AB)', value: '5 cm', tone: 'indigo' },
    ],
    answerLabel: 'Length of AC (cm)',
    answerPlaceholder: 'Enter length',
    unitSuffix: 'cm',
    expectedAnswer: '10',
    formulaHeading: 'Midpoint theorem in right △ABC',
    solutionWorking: [
      'Angle in a semicircle: ∠BAC = 90° ⇒ AC ⊥ AB.',
      'Given OD ⊥ AB ⇒ OD ∥ AC.',
      'Since O is the midpoint of BC and OD ∥ AC, D is the midpoint of AB and AC = 2 × OD = 2 × 5 = 10 cm.',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: '∠BAC = 90° (angle in semicircle) and OD ⊥ AB ⇒ OD ∥ AC' },
      { stepNumber: 2, calculation: 'O is midpoint of BC ⇒ AC = 2 × OD = 2 × 5 = 10 cm' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
];

/**
 * Exercise 4: Cyclic Quadrilaterals (9 Qs: Q1–Q9)
 */
export const VERIFIED_CIRCLES_EX4_QUESTIONS: InteractiveExerciseQuestion[] = [
  {
    id: 'cgbse-g10-math-c12-ex4-q1',
    exerciseId: 'cgbse-g10-math-c12-ex4',
    batchNumber: 1,
    questionNumber: 1,
    shortLabel: '1',
    questionType: 'mcq',
    questionText:
      'In cyclic quadrilateral ABCD, AB ∥ CD and ∠DAB = 80°. Find the remaining interior angles ∠B, ∠C, and ∠D.',
    options: [
      { id: 'opt-a', label: 'A', text: '∠B = 100°, ∠C = 80°, ∠D = 100°' },
      { id: 'opt-b', label: 'B', text: '∠B = 80°, ∠C = 100°, ∠D = 100°' },
      { id: 'opt-c', label: 'C', text: '∠B = 80°, ∠C = 80°, ∠D = 100°' },
      { id: 'opt-d', label: 'D', text: '∠B = 100°, ∠C = 100°, ∠D = 80°' },
    ],
    correctOptionId: 'opt-b',
    explanation:
      'Since AB ∥ CD, co-interior angles sum to 180°: ∠A + ∠D = 180° ⇒ ∠D = 100°. Opposite angles of a cyclic quadrilateral are supplementary: ∠C = 180° − 80° = 100° and ∠B = 180° − 100° = 80°.',
    steps: [
      { stepNumber: 1, calculation: 'AB ∥ CD ⇒ ∠A + ∠D = 180° ⇒ ∠D = 180° − 80° = 100°' },
      { stepNumber: 2, calculation: 'Cyclic quad: ∠C = 180° − ∠A = 100°' },
      { stepNumber: 3, calculation: 'Cyclic quad: ∠B = 180° − ∠D = 80°' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  {
    id: 'cgbse-g10-math-c12-ex4-q2',
    exerciseId: 'cgbse-g10-math-c12-ex4',
    batchNumber: 1,
    questionNumber: 2,
    shortLabel: '2',
    questionType: 'dual-input',
    questionText:
      'In a circle with centre O, ∠SOQ = 152°, P lies on the major arc SQ, and T, R lie on the minor arc SQ. Find (1) ∠QRS and (2) ∠QTS.',
    givenItems: [
      { label: '∠SOQ', value: '152°', tone: 'blue' },
      { label: 'Arc positions', value: 'P major; T, R minor', tone: 'indigo' },
    ],
    fieldA: { label: '∠QRS (°)', placeholder: 'Enter angle', expected: '104', unitSuffix: '°' },
    fieldB: { label: '∠QTS (°)', placeholder: 'Enter angle', expected: '104', unitSuffix: '°' },
    formulaHeading: 'Opposite angles of a cyclic quadrilateral sum to 180°',
    solutionWorking: [
      'Angle on major arc: ∠SPQ = (1/2) × ∠SOQ = 152° / 2 = 76°.',
      'In cyclic quad PQRS: ∠QRS = 180° − ∠SPQ = 180° − 76° = 104°.',
      'In cyclic quad PQTS: ∠QTS = 180° − ∠SPQ = 180° − 76° = 104°.',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: '∠SPQ = 152° ÷ 2 = 76°' },
      { stepNumber: 2, calculation: '∠QRS = 180° − 76° = 104°' },
      { stepNumber: 3, calculation: '∠QTS = 180° − 76° = 104°' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  {
    id: 'cgbse-g10-math-c12-ex4-q3',
    exerciseId: 'cgbse-g10-math-c12-ex4',
    batchNumber: 1,
    questionNumber: 3,
    shortLabel: '3',
    questionType: 'expression',
    questionText:
      'ABCD is a cyclic quadrilateral whose side AB is a diameter of the circle. If ∠ADC = 150°, find ∠BAC.',
    givenItems: [
      { label: 'Diameter', value: 'AB', tone: 'blue' },
      { label: '∠ADC', value: '150°', tone: 'indigo' },
    ],
    answerLabel: '∠BAC (°)',
    answerPlaceholder: 'Enter angle',
    unitSuffix: '°',
    expectedAnswer: '60',
    formulaHeading: 'Cyclic quad + angle in a semicircle',
    solutionWorking: [
      'Opposite angles of cyclic quad ABCD: ∠ABC = 180° − ∠ADC = 180° − 150° = 30°.',
      'Angle in a semicircle on diameter AB: ∠ACB = 90°.',
      'In △ABC: ∠BAC = 180° − (90° + 30°) = 60°.',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: '∠ABC = 180° − 150° = 30°' },
      { stepNumber: 2, calculation: '∠ACB = 90° (angle in semicircle)' },
      { stepNumber: 3, calculation: '∠BAC = 180° − (90° + 30°) = 60°' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  {
    id: 'cgbse-g10-math-c12-ex4-q4',
    exerciseId: 'cgbse-g10-math-c12-ex4',
    batchNumber: 2,
    questionNumber: 4,
    shortLabel: '4',
    questionType: 'expression',
    questionText:
      'ABCD is a cyclic quadrilateral in a circle with centre O where ∠BOD = 124°. Find the exterior angle x at vertex C.',
    givenItems: [
      { label: '∠BOD', value: '124°', tone: 'blue' },
      { label: 'Target', value: 'Exterior angle at C', tone: 'indigo' },
    ],
    answerLabel: 'Exterior angle x (°)',
    answerPlaceholder: 'Enter angle',
    unitSuffix: '°',
    expectedAnswer: '62',
    formulaHeading: 'Exterior angle of cyclic quad = opposite interior angle',
    solutionWorking: [
      '∠BAD = (1/2) × ∠BOD = 124° / 2 = 62°.',
      'Opposite interior angle: ∠BCD = 180° − 62° = 118°.',
      'Exterior angle at C: x = 180° − 118° = 62°.',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: '∠BAD = 124° ÷ 2 = 62°' },
      { stepNumber: 2, calculation: '∠BCD = 180° − 62° = 118°' },
      { stepNumber: 3, calculation: 'x = 180° − 118° = 62°' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  {
    id: 'cgbse-g10-math-c12-ex4-q5',
    exerciseId: 'cgbse-g10-math-c12-ex4',
    batchNumber: 2,
    questionNumber: 5,
    shortLabel: '5',
    questionType: 'mcq',
    questionText:
      'PQ and RS are parallel chords of a circle, and lines RP and SQ meet at M. Which proof shows that MP = MQ?',
    options: [
      {
        id: 'opt-a',
        label: 'A',
        text: 'Exterior angle ∠MPQ = opposite interior ∠RSQ (cyclic quad PQSR); corresponding ∠MQP = ∠RSQ (PQ ∥ RS) ⇒ ∠MPQ = ∠MQP ⇒ MP = MQ',
      },
      {
        id: 'opt-b',
        label: 'B',
        text: 'Since PQ ∥ RS, PQ = RS always implies MP = MQ',
      },
      {
        id: 'opt-c',
        label: 'C',
        text: '∠MPQ + ∠MQP = 180° directly gives MP = MQ',
      },
      {
        id: 'opt-d',
        label: 'D',
        text: 'PR and QS must be diameters so MP = MQ',
      },
    ],
    correctOptionId: 'opt-a',
    explanation:
      'In cyclic quad PQSR, exterior angle ∠MPQ equals opposite interior angle ∠RSQ. Because PQ ∥ RS, corresponding angle ∠MQP also equals ∠RSQ. Thus ∠MPQ = ∠MQP, so △MPQ is isosceles with MP = MQ.',
    steps: [
      { stepNumber: 1, calculation: 'In cyclic quad PQSR, exterior ∠MPQ = opposite interior ∠RSQ' },
      { stepNumber: 2, calculation: 'Since PQ ∥ RS, corresponding ∠MQP = ∠RSQ' },
      { stepNumber: 3, calculation: 'Thus ∠MPQ = ∠MQP ⇒ sides opposite equal angles are equal: MP = MQ' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  {
    id: 'cgbse-g10-math-c12-ex4-q6',
    exerciseId: 'cgbse-g10-math-c12-ex4',
    batchNumber: 2,
    questionNumber: 6,
    shortLabel: '6',
    questionType: 'dual-input',
    questionText:
      'PQ is the diameter of a semicircle with points S and R on the arc, ∠PQR = 60°, and ∠SPR = 40°. Find (1) ∠QPR and (2) ∠PRS.',
    givenItems: [
      { label: 'Diameter', value: 'PQ', tone: 'blue' },
      { label: 'Given angles', value: '∠PQR = 60°, ∠SPR = 40°', tone: 'indigo' },
    ],
    fieldA: { label: '∠QPR (°)', placeholder: 'Enter angle', expected: '30', unitSuffix: '°' },
    fieldB: { label: '∠PRS (°)', placeholder: 'Enter angle', expected: '20', unitSuffix: '°' },
    formulaHeading: 'Angle in semicircle & cyclic quad PQRS',
    solutionWorking: [
      'Angle in semicircle on diameter PQ: ∠PRQ = 90°.',
      'In △PQR: ∠QPR = 180° − (90° + 60°) = 30°.',
      '∠SPQ = ∠SPR + ∠QPR = 40° + 30° = 70°.',
      'In cyclic quad PQRS: ∠SRQ = 180° − ∠SPQ = 110°.',
      '∠PRS = ∠SRQ − ∠PRQ = 110° − 90° = 20°.',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: '∠PRQ = 90° ⇒ ∠QPR = 180° − (90° + 60°) = 30°' },
      { stepNumber: 2, calculation: '∠SPQ = 40° + 30° = 70° ⇒ ∠SRQ = 180° − 70° = 110°' },
      { stepNumber: 3, calculation: '∠PRS = 110° − 90° = 20°' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  {
    id: 'cgbse-g10-math-c12-ex4-q7',
    exerciseId: 'cgbse-g10-math-c12-ex4',
    batchNumber: 3,
    questionNumber: 7,
    shortLabel: '7',
    questionType: 'mcq',
    questionText:
      'Which step proves that if the diagonals of a cyclic quadrilateral are diameters of the circle, then the quadrilateral is a rectangle?',
    options: [
      {
        id: 'opt-a',
        label: 'A',
        text: 'Each diagonal (diameter) subtends 90° in its semicircle, so ∠A = ∠B = ∠C = ∠D = 90° ⇒ rectangle',
      },
      {
        id: 'opt-b',
        label: 'B',
        text: 'Any quadrilateral with equal diagonals is automatically a rectangle',
      },
      {
        id: 'opt-c',
        label: 'C',
        text: 'Diameters always intersect at 90°, so it must be a rectangle',
      },
      {
        id: 'opt-d',
        label: 'D',
        text: 'Sum of interior angles is 360° implies each angle is 90°',
      },
    ],
    correctOptionId: 'opt-a',
    explanation:
      'An angle in a semicircle is 90°. Since both diagonals AC and BD are diameters, all four corner angles (∠A, ∠B, ∠C, ∠D) lie in semicircles and equal 90°, making ABCD a rectangle.',
    steps: [
      { stepNumber: 1, calculation: 'AC is a diameter ⇒ ∠ABC = ∠ADC = 90° (angle in semicircle)' },
      { stepNumber: 2, calculation: 'BD is a diameter ⇒ ∠BAD = ∠BCD = 90° (angle in semicircle)' },
      { stepNumber: 3, calculation: 'All four interior angles are 90° ⇒ ABCD is a rectangle (proved)' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  {
    id: 'cgbse-g10-math-c12-ex4-q8',
    exerciseId: 'cgbse-g10-math-c12-ex4',
    batchNumber: 3,
    questionNumber: 8,
    shortLabel: '8',
    questionType: 'mcq',
    questionText:
      'In quadrilateral PQRS, side SR is produced to Y. If ∠P = ∠QRY, which proof establishes that PQRS is a cyclic quadrilateral?',
    options: [
      {
        id: 'opt-a',
        label: 'A',
        text: 'Linear pair ∠QRS + ∠QRY = 180°; substituting ∠QRY = ∠P gives ∠P + ∠QRS = 180° ⇒ opposite angles supplementary ⇒ cyclic',
      },
      {
        id: 'opt-b',
        label: 'B',
        text: '∠P = ∠QRY directly implies PQ ∥ SY, which makes every quadrilateral cyclic',
      },
      {
        id: 'opt-c',
        label: 'C',
        text: '∠P + ∠Q = 180° follows immediately from ∠P = ∠QRY',
      },
      {
        id: 'opt-d',
        label: 'D',
        text: '△QRY is isosceles, proving PQRS is cyclic',
      },
    ],
    correctOptionId: 'opt-a',
    explanation:
      'Angles ∠QRS and ∠QRY form a linear pair summing to 180°. Replacing ∠QRY with ∠P shows opposite angles ∠P and ∠QRS are supplementary, so PQRS is cyclic.',
    steps: [
      { stepNumber: 1, calculation: 'SR is produced to Y ⇒ ∠QRS + ∠QRY = 180° (linear pair)' },
      { stepNumber: 2, calculation: 'Given ∠P = ∠QRY ⇒ ∠QRS + ∠P = 180°' },
      { stepNumber: 3, calculation: 'Opposite angles are supplementary ⇒ PQRS is cyclic (proved)' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  {
    id: 'cgbse-g10-math-c12-ex4-q9',
    exerciseId: 'cgbse-g10-math-c12-ex4',
    batchNumber: 3,
    questionNumber: 9,
    shortLabel: '9',
    questionType: 'mcq',
    questionText:
      'In trapezium ABCD (AB ∥ CD) with equal non-parallel sides AD = BC, which proof establishes that ABCD is a cyclic quadrilateral?',
    options: [
      {
        id: 'opt-a',
        label: 'A',
        text: 'Draw DE ⊥ AB, CF ⊥ AB ⇒ △ADE ≅ △BCF (RHS) ⇒ ∠A = ∠B; since AB ∥ CD, ∠A + ∠D = 180° ⇒ ∠B + ∠D = 180° ⇒ cyclic',
      },
      {
        id: 'opt-b',
        label: 'B',
        text: 'All trapeziums are automatically cyclic quadrilaterals',
      },
      {
        id: 'opt-c',
        label: 'C',
        text: 'AD = BC directly proves ∠A + ∠B = 180°',
      },
      {
        id: 'opt-d',
        label: 'D',
        text: 'AB ∥ CD directly proves ∠B + ∠D = 180° without congruence',
      },
    ],
    correctOptionId: 'opt-a',
    explanation:
      'Perpendiculars DE and CF between parallel lines are equal. Together with AD = BC and right angles, RHS gives △ADE ≅ △BCF, so ∠A = ∠B. Substituting into co-interior ∠A + ∠D = 180° yields ∠B + ∠D = 180°.',
    steps: [
      { stepNumber: 1, calculation: 'Draw DE ⊥ AB and CF ⊥ AB ⇒ DE = CF (distance between parallels)' },
      { stepNumber: 2, calculation: 'In △ADE & △BCF: ∠E = ∠F = 90°, AD = BC, DE = CF ⇒ congruent (RHS)' },
      { stepNumber: 3, calculation: 'Hence ∠A = ∠B; since AB ∥ CD, ∠A + ∠D = 180° ⇒ ∠B + ∠D = 180°' },
      { stepNumber: 4, calculation: 'Opposite angles are supplementary ⇒ ABCD is cyclic (proved)' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
];

/**
 * Exercise 5: Tangents to a Circle (6 Qs: Q1–Q6)
 */
export const VERIFIED_CIRCLES_EX5_QUESTIONS: InteractiveExerciseQuestion[] = [
  {
    id: 'cgbse-g10-math-c12-ex5-q1',
    exerciseId: 'cgbse-g10-math-c12-ex5',
    batchNumber: 1,
    questionNumber: 1,
    shortLabel: '1',
    questionType: 'expression',
    questionText:
      'From a point P at a distance of 10 cm from the centre O of a circle, the length of tangent PQ is 8 cm. Find the radius of the circle.',
    givenItems: [
      { label: 'OP', value: '10 cm', tone: 'blue' },
      { label: 'Tangent PQ', value: '8 cm', tone: 'indigo' },
    ],
    answerLabel: 'Radius (cm)',
    answerPlaceholder: 'Enter radius',
    unitSuffix: 'cm',
    expectedAnswer: '6',
    formulaHeading: 'Radius ⊥ tangent at point of contact',
    solutionWorking: [
      'Since OQ ⊥ PQ, △OPQ is right-angled at Q.',
      'OQ = √(OP² − PQ²) = √(10² − 8²) = √(100 − 64) = √36 = 6 cm.',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: '∠OQP = 90° (radius ⊥ tangent)' },
      { stepNumber: 2, calculation: 'r = √(10² − 8²) = √36 = 6 cm' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  {
    id: 'cgbse-g10-math-c12-ex5-q2',
    exerciseId: 'cgbse-g10-math-c12-ex5',
    batchNumber: 1,
    questionNumber: 2,
    shortLabel: '2',
    questionType: 'expression',
    questionText:
      'Tangents AP and AQ are drawn from external point A to a circle with centre O. If ∠POQ = 100°, find ∠PAO.',
    givenItems: [
      { label: '∠POQ', value: '100°', tone: 'blue' },
      { label: 'Tangents', value: 'AP & AQ', tone: 'indigo' },
    ],
    answerLabel: '∠PAO (°)',
    answerPlaceholder: 'Enter angle',
    unitSuffix: '°',
    expectedAnswer: '40',
    formulaHeading: '∠PAQ + ∠POQ = 180° and OA bisects ∠PAQ',
    solutionWorking: [
      '∠APO = ∠AQO = 90° (radius ⊥ tangent).',
      'In quadrilateral APOQ: ∠PAQ = 360° − (90° + 90° + 100°) = 80°.',
      'Since △APO ≅ △AQO (RHS), OA bisects ∠PAQ ⇒ ∠PAO = 80° / 2 = 40°.',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: '∠APO = ∠AQO = 90°' },
      { stepNumber: 2, calculation: '∠PAQ = 360° − (90° + 90° + 100°) = 80°' },
      { stepNumber: 3, calculation: '△APO ≅ △AQO ⇒ ∠PAO = 80° ÷ 2 = 40°' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  {
    id: 'cgbse-g10-math-c12-ex5-q3',
    exerciseId: 'cgbse-g10-math-c12-ex5',
    batchNumber: 1,
    questionNumber: 3,
    shortLabel: '3',
    questionType: 'mcq',
    questionText:
      'Which proof shows that tangents drawn at the ends of a diameter AB of a circle are parallel?',
    options: [
      {
        id: 'opt-a',
        label: 'A',
        text: 'Radius ⊥ tangent at A and B gives equal alternate interior angles (90° = 90°) with transversal AB ⇒ tangents are parallel',
      },
      {
        id: 'opt-b',
        label: 'B',
        text: 'Any two tangents to the same circle are parallel',
      },
      {
        id: 'opt-c',
        label: 'C',
        text: 'Tangents have equal lengths from the centre, so they are parallel',
      },
      {
        id: 'opt-d',
        label: 'D',
        text: 'OA = OB implies the tangents meet at 90°',
      },
    ],
    correctOptionId: 'opt-a',
    explanation:
      'Both tangents are perpendicular to diameter AB at points A and B. The resulting alternate interior angles are both 90°, proving the two tangents are parallel.',
    steps: [
      { stepNumber: 1, calculation: 'Let tangents l₁ at A and l₂ at B touch diameter AB' },
      { stepNumber: 2, calculation: 'Radius ⊥ tangent ⇒ ∠1 = 90° at A and ∠2 = 90° at B' },
      { stepNumber: 3, calculation: 'Alternate interior angles ∠1 = ∠2 = 90° ⇒ l₁ ∥ l₂ (proved)' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  {
    id: 'cgbse-g10-math-c12-ex5-q4',
    exerciseId: 'cgbse-g10-math-c12-ex5',
    batchNumber: 2,
    questionNumber: 4,
    shortLabel: '4',
    questionType: 'mcq',
    questionText:
      'A circle touches all four sides AB, BC, CD, DA of a quadrilateral ABCD at P, Q, R, S respectively. Which proof establishes AB + CD = BC + DA?',
    options: [
      {
        id: 'opt-a',
        label: 'A',
        text: 'Equal tangents from external vertices give AP = AS, BP = BQ, CR = CQ, DR = DS; adding pairs yields AB + CD = BC + DA',
      },
      {
        id: 'opt-b',
        label: 'B',
        text: 'Opposite sides of any quadrilateral around a circle are always equal (AB = CD)',
      },
      {
        id: 'opt-c',
        label: 'C',
        text: 'Perpendicular radii bisect every side of ABCD',
      },
      {
        id: 'opt-d',
        label: 'D',
        text: 'ABCD must be cyclic so opposite angles sum to 180°',
      },
    ],
    correctOptionId: 'opt-a',
    explanation:
      'Tangents from an external point to a circle are equal. Adding AP + BP + CR + DR = AS + BQ + CQ + DS groups cleanly into AB + CD = BC + DA.',
    steps: [
      { stepNumber: 1, calculation: 'AP = AS, BP = BQ, CR = CQ, DR = DS (equal external tangents)' },
      { stepNumber: 2, calculation: 'Add: (AP + BP) + (CR + DR) = (AS + DS) + (BQ + CQ)' },
      { stepNumber: 3, calculation: 'AB + CD = DA + BC ⇒ AB + CD = BC + DA (proved)' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  {
    id: 'cgbse-g10-math-c12-ex5-q5',
    exerciseId: 'cgbse-g10-math-c12-ex5',
    batchNumber: 2,
    questionNumber: 5,
    shortLabel: '5',
    questionType: 'mcq',
    questionText:
      'Which proof shows that the angle θ between two tangents from an external point A and the angle φ subtended by the chord of contact PQ at the centre O are supplementary (θ + φ = 180°)?',
    options: [
      {
        id: 'opt-a',
        label: 'A',
        text: 'In quad APOQ, ∠APO = ∠AQO = 90° (radius ⊥ tangent), so θ + φ + 90° + 90° = 360° ⇒ θ + φ = 180°',
      },
      {
        id: 'opt-b',
        label: 'B',
        text: 'AP = AQ implies θ = φ = 90° always',
      },
      {
        id: 'opt-c',
        label: 'C',
        text: 'APOQ is always a rectangle so opposite angles sum to 180°',
      },
      {
        id: 'opt-d',
        label: 'D',
        text: 'Angles in the same segment give θ + φ = 180°',
      },
    ],
    correctOptionId: 'opt-a',
    explanation:
      'Since radius is perpendicular to tangent at both points of contact, ∠APO = ∠AQO = 90°. The angle sum of quadrilateral APOQ (360°) immediately forces θ + φ = 180°.',
    steps: [
      { stepNumber: 1, calculation: 'OP ⊥ AP and OQ ⊥ AQ ⇒ ∠APO = ∠AQO = 90°' },
      { stepNumber: 2, calculation: 'Sum of angles in quad APOQ = 360° ⇒ θ + φ + 90° + 90° = 360°' },
      { stepNumber: 3, calculation: 'Hence θ + φ = 180° (supplementary, proved)' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  {
    id: 'cgbse-g10-math-c12-ex5-q6',
    exerciseId: 'cgbse-g10-math-c12-ex5',
    batchNumber: 2,
    questionNumber: 6,
    shortLabel: '6',
    questionType: 'mcq',
    questionText:
      'A tangent PQ (touching the circle at N) intercepts two parallel tangents PM (touching at M) and QL (touching at L). Which proof shows ∠POQ = 90° at the centre O?',
    options: [
      {
        id: 'opt-a',
        label: 'A',
        text: 'With ∠ONP = ∠OMP = 90°, △OPN ≅ △OPM (RHS) ⇒ ∠NOP = ∠MOP; similarly △OQN ≅ △OQL ⇒ ∠NOQ = ∠LOQ; since ∠MOL = 180°, ∠POQ = 90°',
      },
      {
        id: 'opt-b',
        label: 'B',
        text: 'PQ is always parallel to ML so ∠POQ = 90°',
      },
      {
        id: 'opt-c',
        label: 'C',
        text: 'PM = QL immediately implies △POQ is a right triangle',
      },
      {
        id: 'opt-d',
        label: 'D',
        text: 'OM = ON = OL makes △POQ equilateral',
      },
    ],
    correctOptionId: 'opt-a',
    explanation:
      'By RHS congruence, △OPN ≅ △OPM (since ∠ONP = ∠OMP = 90°, ON = OM, common OP), so OP bisects ∠MON. Similarly OQ bisects ∠LON. Because ML is a diameter, ∠MON + ∠LON = 180°, yielding ∠POQ = (1/2)(180°) = 90°.',
    steps: [
      { stepNumber: 1, calculation: '∠ONP = ∠OMP = 90°, ON = OM, OP = OP ⇒ △OPN ≅ △OPM (RHS) ⇒ ∠NOP = ∠MOP' },
      { stepNumber: 2, calculation: 'Similarly, △OQN ≅ △OQL (RHS) ⇒ ∠NOQ = ∠LOQ' },
      { stepNumber: 3, calculation: 'ML is a diameter ⇒ ∠MON + ∠LON = 180° ⇒ 2(∠NOP + ∠NOQ) = 180°' },
      { stepNumber: 4, calculation: 'Hence ∠POQ = ∠NOP + ∠NOQ = 90° (proved)' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
];
