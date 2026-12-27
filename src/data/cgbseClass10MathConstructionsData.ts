/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {
  InteractiveExerciseQuestion,
  PolynomialExerciseInfo,
} from './cgbseClass10MathPolynomialsData';

export const CONSTRUCTIONS_CHAPTER_ID = 'cgbse-g10-math-c13';

export const CONSTRUCTIONS_STORAGE_KEY_PREFIX =
  'nieve_cgbse_g10_math_constructions_questions_';

export const CONSTRUCTIONS_EXERCISES: PolynomialExerciseInfo[] = [
  {
    id: 'cgbse-g10-math-c13-ex1',
    exerciseNumber: 1,
    title: 'Exercise 1: Segments, Angles & Triangles',
    description:
      'Compass transfer of line segments, angle bisection strategies, triangle inequality checks, and angle-sum verification.',
  },
  {
    id: 'cgbse-g10-math-c13-ex2',
    exerciseNumber: 2,
    title: 'Exercise 2: Similar Triangles (Scale Factor)',
    description:
      'Constructing similar triangles using ray division and parallel lines for both proper and improper scale factors.',
  },
  {
    id: 'cgbse-g10-math-c13-ex3',
    exerciseNumber: 3,
    title: 'Exercise 3: Perpendiculars, Quadrilaterals, Incircle & Circumcircle',
    description:
      'Perpendicular bisectors, parallel lines, quadrilaterals, circumcircle, incircle, and finding the centre of a circle.',
  },
];

/**
 * Exercise 1: Segments, Angles & Triangles (6 Qs: Q1–Q3, Q4(a), Q4(b), Q5)
 */
export const VERIFIED_CONSTRUCTIONS_EX1_QUESTIONS: InteractiveExerciseQuestion[] = [
  {
    id: 'cgbse-g10-math-c13-ex1-q1',
    exerciseId: 'cgbse-g10-math-c13-ex1',
    batchNumber: 1,
    questionNumber: 1,
    shortLabel: '1',
    questionType: 'mcq',
    questionText:
      'Two line segments a = 2 cm and b = 4 cm are given. Using compass transfer along a ray, what are the constructed lengths of (a) a + b, (b) b − a, (c) 2b + a, and (d) 3a − b?',
    options: [
      { id: 'opt-a', label: 'A', text: '6 cm, 2 cm, 10 cm, and 2 cm' },
      { id: 'opt-b', label: 'B', text: '6 cm, 2 cm, 8 cm, and 4 cm' },
      { id: 'opt-c', label: 'C', text: '8 cm, 2 cm, 10 cm, and 2 cm' },
      { id: 'opt-d', label: 'D', text: '6 cm, 4 cm, 10 cm, and 2 cm' },
    ],
    correctOptionId: 'opt-a',
    explanation:
      'Transferring lengths with a compass along a straight ray adds segments end-to-end and subtracts by stepping back from the endpoint: a + b = 6 cm, b − a = 2 cm, 2b + a = 10 cm, and 3a − b = 2 cm.',
    steps: [
      {
        stepNumber: 1,
        calculation: 'Draw a working ray OX with a ruler and measure a = 2 cm and b = 4 cm on the compass.',
      },
      {
        stepNumber: 2,
        calculation: '(a) a + b: Cut OA = a = 2 cm on OX, then from A step forward AB = b = 4 cm ⇒ OB = 6 cm.',
      },
      {
        stepNumber: 3,
        calculation: '(b) b − a: Cut OB = b = 4 cm on OX, then from B step back BA = a = 2 cm toward O ⇒ OA = 2 cm.',
      },
      {
        stepNumber: 4,
        calculation: '(c) 2b + a: Cut OC = b = 4 cm, then CD = b = 4 cm, then DE = a = 2 cm end-to-end ⇒ OE = 10 cm.',
      },
      {
        stepNumber: 5,
        calculation: '(d) 3a − b: Cut three equal arcs of length a = 2 cm to get OP = 6 cm, then step back PQ = b = 4 cm toward O ⇒ OQ = 2 cm.',
      },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  {
    id: 'cgbse-g10-math-c13-ex1-q2',
    exerciseId: 'cgbse-g10-math-c13-ex1',
    batchNumber: 1,
    questionNumber: 2,
    shortLabel: '2',
    questionType: 'mcq',
    questionText:
      'Using only a ruler and compass, which bisection strategy correctly constructs the angles 15°, 45°, 75°, and 105°?',
    options: [
      {
        id: 'opt-a',
        label: 'A',
        text: '15°: bisect 60°; 45°: bisect between 30° and 60°; 75°: bisect between 60° and 120°; 105°: bisect 120°',
      },
      {
        id: 'opt-b',
        label: 'B',
        text: '15°: bisect 30° (half of 60°); 45°: bisect 90°; 75°: bisect between 60° and 90°; 105°: bisect between 90° and 120°',
      },
      {
        id: 'opt-c',
        label: 'C',
        text: '15°: bisect 45°; 45°: bisect 60°; 75°: bisect 150°; 105°: bisect between 60° and 120°',
      },
      {
        id: 'opt-d',
        label: 'D',
        text: '15°: subtract 60° from 90°; 45°: bisect 120°; 75°: bisect 90°; 105°: bisect between 120° and 180°',
      },
    ],
    correctOptionId: 'opt-b',
    explanation:
      'Starting from the fundamental compass angles 60°, 90°, and 120° on a semicircle arc, repeated angle bisection yields 30°, 15°, 45°, 75°, and 105°.',
    steps: [
      {
        stepNumber: 1,
        calculation: 'Draw ray OA. With centre O and any convenient radius, draw a semicircle arc meeting OA at B. Using the same radius from B, cut C (60°), and from C cut D (120°).',
      },
      {
        stepNumber: 2,
        calculation: 'Construct 90°: With equal radii (> ½ CD) centred at C and D, draw intersecting arcs at E. Ray OE gives ∠AOE = 90°.',
      },
      {
        stepNumber: 3,
        calculation: 'Construct 15°: Bisect ∠AOC (60°) using arcs from B and C to get 30° ray OF. Next, bisect ∠AOF (30°) using arcs from B and the arc intersection on OF to obtain 15°.',
      },
      {
        stepNumber: 4,
        calculation: 'Construct 45°: Bisect ∠AOE (90°) by drawing intersecting arcs from B (0° mark) and the 90° arc mark on OE. Join O to the intersection to obtain 45°.',
      },
      {
        stepNumber: 5,
        calculation: 'Construct 75°: Bisect ∠COE (between 60° and 90°) by drawing intersecting arcs from C (60° mark) and the 90° mark on OE. (60° + 90°) ÷ 2 = 75°.',
      },
      {
        stepNumber: 6,
        calculation: 'Construct 105°: Bisect ∠EOD (between 90° and 120°) by drawing intersecting arcs from the 90° mark on OE and D (120° mark). (90° + 120°) ÷ 2 = 105°.',
      },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  {
    id: 'cgbse-g10-math-c13-ex1-q3',
    exerciseId: 'cgbse-g10-math-c13-ex1',
    batchNumber: 1,
    questionNumber: 3,
    shortLabel: '3',
    questionType: 'mcq',
    questionText:
      'Given an obtuse angle X° = 120° and an acute angle Y° = 50°, find the measures of (a) X° − Y°, (b) X° + Y°, (c) (180 − X)°, and (d) 2Y°.',
    options: [
      { id: 'opt-a', label: 'A', text: '70°, 170°, 50°, and 100°' },
      { id: 'opt-b', label: 'B', text: '80°, 170°, 60°, and 100°' },
      { id: 'opt-c', label: 'C', text: '70°, 170°, 60°, and 100°' },
      { id: 'opt-d', label: 'D', text: '70°, 160°, 60°, and 110°' },
    ],
    correctOptionId: 'opt-c',
    explanation:
      'Using compass arc-transfer to copy angles along a common vertex: X° − Y° = 120° − 50° = 70°, X° + Y° = 120° + 50° = 170°, (180 − X)° = 180° − 120° = 60°, and 2Y° = 2 × 50° = 100°.',
    steps: [
      {
        stepNumber: 1,
        calculation: 'Draw equal-radius arcs centred at the vertices of X° (120°) and Y° (50°) to capture their chord spans on the compass.',
      },
      {
        stepNumber: 2,
        calculation: '(a) X° − Y°: Copy X° = 120° from a base ray, then step the chord of Y° = 50° back inside the arc ⇒ 120° − 50° = 70°.',
      },
      {
        stepNumber: 3,
        calculation: '(b) X° + Y°: Copy X° = 120°, then step the chord of Y° = 50° outward beyond the 120° arm ⇒ 120° + 50° = 170°.',
      },
      {
        stepNumber: 4,
        calculation: '(c) (180 − X)°: Draw a straight line (180°) with vertex O, copy X° = 120° on one side; the remaining supplementary angle is 180° − 120° = 60°.',
      },
      {
        stepNumber: 5,
        calculation: '(d) 2Y°: Draw a ray and transfer the chord of Y° = 50° twice consecutively along the arc ⇒ 50° + 50° = 100°.',
      },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  {
    id: 'cgbse-g10-math-c13-ex1-q4a',
    exerciseId: 'cgbse-g10-math-c13-ex1',
    batchNumber: 1,
    questionNumber: 4,
    shortLabel: '4(a)',
    questionType: 'mcq',
    questionText:
      'Three fixed line segments have lengths r = 1.2 cm, s = 2.2 cm, and t = 3.8 cm. Is it possible to construct a triangle with sides r, s, and t?',
    options: [
      { id: 'opt-a', label: 'A', text: 'Yes — a triangle can be constructed' },
      { id: 'opt-b', label: 'B', text: 'No — a triangle cannot be constructed' },
    ],
    correctOptionId: 'opt-b',
    explanation:
      'By the triangle inequality, the sum of any two sides must be strictly greater than the third side. Here r + s = 1.2 + 2.2 = 3.4 cm < 3.8 cm = t, so the arcs do not intersect.',
    steps: [
      {
        stepNumber: 1,
        calculation: 'Draw the longest segment AB = t = 3.8 cm using a ruler.',
      },
      {
        stepNumber: 2,
        calculation: 'With centre A and radius r = 1.2 cm, draw an arc above AB.',
      },
      {
        stepNumber: 3,
        calculation: 'With centre B and radius s = 2.2 cm, draw an arc above AB.',
      },
      {
        stepNumber: 4,
        calculation: 'Check sum: r + s = 1.2 + 2.2 = 3.4 cm < 3.8 cm = t. A gap of 0.4 cm remains between the arcs, so they never intersect.',
      },
      {
        stepNumber: 5,
        calculation: 'Conclusion: No — a triangle cannot be constructed because the triangle inequality fails.',
      },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  {
    id: 'cgbse-g10-math-c13-ex1-q4b',
    exerciseId: 'cgbse-g10-math-c13-ex1',
    batchNumber: 2,
    questionNumber: 5,
    shortLabel: '4(b)',
    questionType: 'mcq',
    questionText:
      'Can a triangle be constructed from segments s = 2.2 cm, t = 3.8 cm, and a third segment equal to s + t = 6.0 cm (the degenerate case tested in the textbook solution)?',
    options: [
      { id: 'opt-a', label: 'A', text: 'Yes — a triangle can be constructed' },
      { id: 'opt-b', label: 'B', text: 'No — a triangle cannot be constructed' },
    ],
    correctOptionId: 'opt-b',
    explanation:
      'Because 2.2 + 3.8 = 6.0 equals the third side exactly, the two arcs meet only on the base segment itself, collapsing into a straight line (degenerate case). Note: if the third side is taken literally as r + t = 5.0 cm (with r = 1.2 < s = 2.2), then s + t = 6.0 > 5.0 would form a valid triangle.',
    steps: [
      {
        stepNumber: 1,
        calculation: 'Draw the base segment AB = s + t = 2.2 + 3.8 = 6.0 cm using a ruler.',
      },
      {
        stepNumber: 2,
        calculation: 'With centre A and radius s = 2.2 cm, draw an arc.',
      },
      {
        stepNumber: 3,
        calculation: 'With centre B and radius t = 3.8 cm, draw an arc.',
      },
      {
        stepNumber: 4,
        calculation: 'Observe that 2.2 + 3.8 = 6.0 cm, so the arcs merely touch at a point C lying directly ON segment AB. All three points A, C, and B are collinear.',
      },
      {
        stepNumber: 5,
        calculation: 'Conclusion: No — the sides collapse into a straight line (area = 0). (Note: if the third side is taken literally as r + t = 5.0 cm with r = 1.2 < s = 2.2, then s + t = 6.0 > 5.0 would satisfy the triangle inequality and form a valid triangle.)',
      },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  {
    id: 'cgbse-g10-math-c13-ex1-q5',
    exerciseId: 'cgbse-g10-math-c13-ex1',
    batchNumber: 2,
    questionNumber: 6,
    shortLabel: '5',
    questionType: 'expression',
    questionText:
      'Construct any triangle △ABC and a line l parallel to base BC passing through vertex A. What is the verified sum of the three angles formed along line l at vertex A (matching the sum of interior angles of △ABC)?',
    givenItems: [
      { label: 'Line through A', value: 'l ∥ BC', tone: 'blue' },
      { label: 'Angles along l', value: '∠1 + ∠A + ∠2', tone: 'indigo' },
    ],
    answerLabel: 'Sum of angles along line l (°)',
    answerPlaceholder: 'Enter angle sum',
    unitSuffix: '°',
    expectedAnswer: '180',
    formulaHeading: 'Alternate interior angles & straight-angle property',
    solutionWorking: [
      'Construct line l through A parallel to BC by copying ∠B as an alternate interior angle ∠1 on the left of AB.',
      'Since l ∥ BC and AC is a transversal, alternate interior angles give ∠2 = ∠C.',
      'The three angles ∠1, ∠A, and ∠2 form a straight angle along line l, so ∠1 + ∠A + ∠2 = 180°, proving ∠A + ∠B + ∠C = 180°.',
    ].join('\n'),
    steps: [
      {
        stepNumber: 1,
        calculation: 'Draw any triangle △ABC with a ruler.',
      },
      {
        stepNumber: 2,
        calculation: 'Draw an arc centred at B cutting BA and BC; draw an equal-radius arc centred at A crossing AB, and transfer the chord width to mark an equal alternate interior angle ∠1 on the side of AB opposite C.',
      },
      {
        stepNumber: 3,
        calculation: 'Draw line l through A and the marked point. Since alternate interior angles ∠1 and ∠B are equal, l ∥ BC.',
      },
      {
        stepNumber: 4,
        calculation: 'With transversal AC across parallel lines l and BC, alternate interior angle ∠2 on the right of AC equals ∠C.',
      },
      {
        stepNumber: 5,
        calculation: 'Along straight line l at vertex A: ∠1 + ∠A + ∠2 = 180° ⇒ ∠B + ∠A + ∠C = 180°.',
      },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
];

/**
 * Exercise 2: Similar Triangles (Scale Factor) (4 Qs: Q1–Q4)
 */
export const VERIFIED_CONSTRUCTIONS_EX2_QUESTIONS: InteractiveExerciseQuestion[] = [
  {
    id: 'cgbse-g10-math-c13-ex2-q1',
    exerciseId: 'cgbse-g10-math-c13-ex2',
    batchNumber: 1,
    questionNumber: 1,
    shortLabel: '1',
    questionType: 'mcq',
    questionText:
      'To construct a triangle similar to a given △ABC with scale factor 3/5, identify the correct division steps on an acute ray BX drawn below BC.',
    options: [
      {
        id: 'opt-a',
        label: 'A',
        text: 'Mark 5 equal arcs B₁–B₅ on BX, join B₃ to C, draw a line through B₅ parallel to B₃C meeting BC extended at P, then draw PQ ∥ CA',
      },
      {
        id: 'opt-b',
        label: 'B',
        text: 'Mark 5 equal arcs B₁–B₅ on BX, join B₅ to C, draw a line through B₃ parallel to B₅C meeting BC at P, then draw PQ ∥ CA',
      },
      {
        id: 'opt-c',
        label: 'C',
        text: 'Mark 3 equal arcs B₁–B₃ on BX, join B₃ to C, draw a line through B₅ parallel to B₃C meeting BC extended at P',
      },
      {
        id: 'opt-d',
        label: 'D',
        text: 'Mark 8 equal arcs B₁–B₈ on BX, join B₈ to C, draw a line through B₃ parallel to B₈C meeting BC at P',
      },
    ],
    correctOptionId: 'opt-b',
    explanation:
      'For scale factor m/n = 3/5 (< 1), mark max(3, 5) = 5 equal arcs on ray BX, join the denominator point B₅ to C, and draw a parallel through the numerator point B₃ to divide BC internally in the ratio 3:2.',
    steps: [
      {
        stepNumber: 1,
        calculation: 'Draw the given triangle △ABC and draw a ray BX making an acute angle with BC on the side opposite vertex A.',
      },
      {
        stepNumber: 2,
        calculation: 'Locate 5 points B₁, B₂, B₃, B₄, B₅ along BX at equal compass intervals so that BB₁ = B₁B₂ = B₂B₃ = B₃B₄ = B₄B₅.',
      },
      {
        stepNumber: 3,
        calculation: 'Join B₅ (denominator = 5) to C using a ruler.',
      },
      {
        stepNumber: 4,
        calculation: 'Through B₃ (numerator = 3), draw B₃P ∥ B₅C by copying ∠BB₅C as a corresponding angle at B₃, meeting BC at P.',
      },
      {
        stepNumber: 5,
        calculation: 'Through P, draw PQ ∥ CA by copying ∠ACB as a corresponding angle at P, meeting BA at Q. Then △QBP ~ △ABC with scale factor 3/5.',
      },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  {
    id: 'cgbse-g10-math-c13-ex2-q2',
    exerciseId: 'cgbse-g10-math-c13-ex2',
    batchNumber: 1,
    questionNumber: 2,
    shortLabel: '2',
    questionType: 'mcq',
    questionText:
      'Construct an equilateral triangle △PQR and a similar triangle △ABC such that PQ = (3/4) AB. What is the true scale factor of △ABC relative to △PQR, and which ray-division step is correct?',
    options: [
      {
        id: 'opt-a',
        label: 'A',
        text: 'Scale factor is 3/4 (△ABC is smaller); mark 4 equal arcs Q₁–Q₄ on QX, join Q₄ to R, and draw a parallel from Q₃ meeting QR at C',
      },
      {
        id: 'opt-b',
        label: 'B',
        text: 'Scale factor is 4/3 (△ABC is larger than △PQR); mark 4 equal arcs Q₁–Q₄ on ray QX, join Q₄ to R, and draw a parallel from Q₃ meeting QR at C',
      },
      {
        id: 'opt-c',
        label: 'C',
        text: 'Scale factor is 4/3 (△ABC is larger than △PQR); mark 4 equal arcs Q₁–Q₄ on ray QX, join Q₃ to R, and draw a parallel from Q₄ meeting QR extended at C',
      },
      {
        id: 'opt-d',
        label: 'D',
        text: 'Scale factor is 3/4 (△ABC is smaller); mark 3 equal arcs Q₁–Q₃ on QX, join Q₃ to R, and draw a parallel from Q₁ meeting QR at C',
      },
    ],
    correctOptionId: 'opt-c',
    explanation:
      'Since PQ = (3/4) AB, rearranging gives AB = (4/3) PQ. Therefore △ABC is larger than △PQR with scale factor 4/3: join Q₃ (denominator of AB/PQ) to R, then draw a parallel through Q₄ (numerator) to meet QR extended at C.',
    steps: [
      {
        stepNumber: 1,
        calculation: 'Rearrange the relation: PQ = (3/4) AB ⇒ AB / PQ = 4 / 3. So △ABC has scale factor 4/3 relative to △PQR (larger triangle).',
      },
      {
        stepNumber: 2,
        calculation: 'Construct equilateral △PQR using ruler and compass (all sides equal, all angles 60°), then extend rays QP and QR.',
      },
      {
        stepNumber: 3,
        calculation: 'Draw an acute ray QX below QR and mark 4 equal arcs Q₁, Q₂, Q₃, Q₄ along QX.',
      },
      {
        stepNumber: 4,
        calculation: 'Join Q₃ (denominator = 3) to R.',
      },
      {
        stepNumber: 5,
        calculation: 'Through Q₄ (numerator = 4), draw Q₄C ∥ Q₃R meeting extended QR at C.',
      },
      {
        stepNumber: 6,
        calculation: 'Through C, draw CA ∥ RP meeting extended QP at A. Then △AQC (renamed △ABC with B at Q) is equilateral and similar to △PQR with AB = (4/3) PQ, so PQ = (3/4) AB.',
      },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  {
    id: 'cgbse-g10-math-c13-ex2-q3',
    exerciseId: 'cgbse-g10-math-c13-ex2',
    batchNumber: 1,
    questionNumber: 3,
    shortLabel: '3',
    questionType: 'mcq',
    questionText:
      'Construct a triangle △PQR and a similar triangle △ABC such that AB = (2/3) PQ. Identify the correct scale factor and ray-division step on acute ray QX below QR.',
    options: [
      {
        id: 'opt-a',
        label: 'A',
        text: 'Scale factor is 2/3 (△ABC is smaller); mark 3 equal arcs Q₁–Q₃ on ray QX, join Q₃ to R, and draw a parallel from Q₂ meeting QR at C',
      },
      {
        id: 'opt-b',
        label: 'B',
        text: 'Scale factor is 3/2 (△ABC is larger); mark 3 equal arcs Q₁–Q₃ on ray QX, join Q₂ to R, and draw a parallel from Q₃ meeting QR extended at C',
      },
      {
        id: 'opt-c',
        label: 'C',
        text: 'Scale factor is 2/3 (△ABC is smaller); mark 2 equal arcs Q₁–Q₂ on ray QX, join Q₂ to R, and draw a parallel from Q₁ meeting QR at C',
      },
      {
        id: 'opt-d',
        label: 'D',
        text: 'Scale factor is 2/3 (△ABC is smaller); mark 3 equal arcs Q₁–Q₃ on ray QX, join Q₁ to R, and draw a parallel from Q₃ meeting QR extended at C',
      },
    ],
    correctOptionId: 'opt-a',
    explanation:
      'AB = (2/3) PQ means AB/PQ = 2/3 (< 1), so the new triangle is smaller. Join Q₃ (denominator = 3) to R and draw a parallel through Q₂ (numerator = 2) to meet QR internally at C.',
    steps: [
      {
        stepNumber: 1,
        calculation: 'Draw the given triangle △PQR and draw an acute ray QX from Q on the side opposite vertex P.',
      },
      {
        stepNumber: 2,
        calculation: 'Mark 3 equal compass arcs Q₁, Q₂, Q₃ on QX so QQ₁ = Q₁Q₂ = Q₂Q₃.',
      },
      {
        stepNumber: 3,
        calculation: 'Join Q₃ (denominator = 3) to R.',
      },
      {
        stepNumber: 4,
        calculation: 'Through Q₂ (numerator = 2), draw Q₂C ∥ Q₃R by copying ∠QQ₃R as a corresponding angle, meeting QR at C.',
      },
      {
        stepNumber: 5,
        calculation: 'Through C, draw CA ∥ RP meeting QP at A. Then △AQC (with B at Q) ~ △PQR with AB = (2/3) PQ.',
      },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  {
    id: 'cgbse-g10-math-c13-ex2-q4',
    exerciseId: 'cgbse-g10-math-c13-ex2',
    batchNumber: 1,
    questionNumber: 4,
    shortLabel: '4',
    questionType: 'mcq',
    questionText:
      'Construct two similar triangles such that the new triangle △PQR is 4/3 times the given △ABC. Identify the correct ray-division step on acute ray BX below BC.',
    options: [
      {
        id: 'opt-a',
        label: 'A',
        text: 'Mark 4 equal arcs B₁–B₄ on ray BX, join B₄ to C, draw a parallel from B₃ meeting BC at R, then draw RP ∥ CA',
      },
      {
        id: 'opt-b',
        label: 'B',
        text: 'Mark 3 equal arcs B₁–B₃ on ray BX, join B₃ to C, draw a parallel from B₁ meeting BC at R',
      },
      {
        id: 'opt-c',
        label: 'C',
        text: 'Mark 7 equal arcs B₁–B₇ on ray BX, join B₇ to C, draw a parallel from B₄ meeting BC at R',
      },
      {
        id: 'opt-d',
        label: 'D',
        text: 'Mark 4 equal arcs B₁–B₄ on ray BX, join B₃ to C, draw a parallel from B₄ meeting BC extended at R, then draw RP ∥ CA meeting BA extended at P',
      },
    ],
    correctOptionId: 'opt-d',
    explanation:
      'For scale factor 4/3 (> 1), mark max(4, 3) = 4 equal arcs on ray BX, join B₃ (denominator) to C, draw a parallel through B₄ (numerator) to meet extended BC at R, and then draw RP ∥ CA meeting extended BA at P.',
    steps: [
      {
        stepNumber: 1,
        calculation: 'Draw the given triangle △ABC and extend sides BC and BA outward.',
      },
      {
        stepNumber: 2,
        calculation: 'Draw an acute ray BX below BC and mark 4 equal arcs B₁, B₂, B₃, B₄ along BX.',
      },
      {
        stepNumber: 3,
        calculation: 'Join B₃ (denominator = 3) to C.',
      },
      {
        stepNumber: 4,
        calculation: 'Through B₄ (numerator = 4), draw B₄R ∥ B₃C by copying ∠BB₃C as a corresponding angle, meeting extended BC at R.',
      },
      {
        stepNumber: 5,
        calculation: 'Through R, draw RP ∥ CA by copying ∠BCA as a corresponding angle, meeting extended BA at P. Then △PBR (renamed △PQR with Q at B) is 4/3 times △ABC.',
      },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
];

/**
 * Exercise 3: Perpendiculars, Quadrilaterals, Incircle & Circumcircle (12 Qs)
 */
export const VERIFIED_CONSTRUCTIONS_EX3_QUESTIONS: InteractiveExerciseQuestion[] = [
  {
    id: 'cgbse-g10-math-c13-ex3-q1-1',
    exerciseId: 'cgbse-g10-math-c13-ex3',
    batchNumber: 1,
    questionNumber: 1,
    shortLabel: '1(i–ii)',
    questionType: 'mcq',
    questionText:
      'Compare constructing a perpendicular using a compass (i) at a point P ON line l, versus (ii) from an external point s to line al.',
    options: [
      {
        id: 'opt-a',
        label: 'A',
        text: 'At P on l: cut equal arcs X, Y on both sides of P, then bisect XY; from external point s: cut an arc intersecting al at two points p and r, then construct the perpendicular bisector of pr passing through s',
      },
      {
        id: 'opt-b',
        label: 'B',
        text: 'At P on l: draw a single arc through P from outside; from external point s: simply drop a vertical line with a ruler by eye',
      },
      {
        id: 'opt-c',
        label: 'C',
        text: 'At P on l: draw a 60° angle first; from external point s: cut only one point on al and bisect the angle',
      },
      {
        id: 'opt-d',
        label: 'D',
        text: 'Both cases require drawing two parallel lines before any arcs can be struck',
      },
    ],
    correctOptionId: 'opt-a',
    explanation:
      'Both constructions turn the target point into a vertex on the perpendicular bisector of a symmetric chord/segment: XY centred at P (for a point on l), and pr cut by an arc centred at s (for an external point).',
    steps: [
      {
        stepNumber: 1,
        calculation: '(i) Point P ON line l: With centre P and any radius, cut line l on both sides at X and Y (so PX = PY).',
      },
      {
        stepNumber: 2,
        calculation: 'With centres X and Y and radius > PX, draw arcs intersecting at Z above l. Join PZ ⇒ PZ ⊥ l at P.',
      },
      {
        stepNumber: 3,
        calculation: '(ii) External point s to line al: With centre s and radius larger than the distance to al, draw an arc cutting al at two distinct points p and r (so sp = sr).',
      },
      {
        stepNumber: 4,
        calculation: 'With centres p and r and radius > ½ pr, draw arcs intersecting at t on the opposite side of al from s. Join st ⇒ st ⊥ al.',
      },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  {
    id: 'cgbse-g10-math-c13-ex3-q1-3',
    exerciseId: 'cgbse-g10-math-c13-ex3',
    batchNumber: 1,
    questionNumber: 2,
    shortLabel: '1(iii)',
    questionType: 'mcq',
    questionText:
      'To construct the perpendicular bisector of a 6 cm line segment JK using a compass and ruler, what compass radius must be used from centres J and K?',
    options: [
      {
        id: 'opt-a',
        label: 'A',
        text: 'Exactly 2 cm (one-third of JK) so the arcs do not overlap',
      },
      {
        id: 'opt-b',
        label: 'B',
        text: 'Strictly greater than half of JK (more than 3 cm) so the arcs intersect above and below JK',
      },
      {
        id: 'opt-c',
        label: 'C',
        text: 'Strictly less than 3 cm so the midpoint stays inside the circle',
      },
      {
        id: 'opt-d',
        label: 'D',
        text: 'Exactly 3 cm so the arcs only touch on JK and never cross above or below',
      },
    ],
    correctOptionId: 'opt-b',
    explanation:
      'Two equal-radius circles centred at J and K intersect at two distinct points (one above and one below JK) if and only if the radius is strictly greater than half of JK (r > 3 cm).',
    steps: [
      {
        stepNumber: 1,
        calculation: 'Draw line segment JK = 6 cm with a ruler.',
      },
      {
        stepNumber: 2,
        calculation: 'Open the compass to a radius strictly greater than ½ JK = 3 cm (for example, 4 cm).',
      },
      {
        stepNumber: 3,
        calculation: 'With centre J, draw arcs above and below JK. Keeping the same radius, draw arcs from centre K intersecting the first pair at P and Q.',
      },
      {
        stepNumber: 4,
        calculation: 'Join PQ with a ruler, meeting JK at M. Then PQ ⊥ JK and JM = MK = 3 cm.',
      },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  {
    id: 'cgbse-g10-math-c13-ex3-q1-4',
    exerciseId: 'cgbse-g10-math-c13-ex3',
    batchNumber: 1,
    questionNumber: 3,
    shortLabel: '1(iv–v)',
    questionType: 'mcq',
    questionText:
      'To draw a line parallel to line l through an external point T (or parallel to segment ED through point F) using only a compass and ruler, which geometric principle guarantees parallelism?',
    options: [
      {
        id: 'opt-a',
        label: 'A',
        text: 'Ensuring the transversal meets line l at exactly 45°',
      },
      {
        id: 'opt-b',
        label: 'B',
        text: 'Making the sum of alternate interior angles equal to 90°',
      },
      {
        id: 'opt-c',
        label: 'C',
        text: 'Constructing equal alternate interior angles (or equal corresponding angles) using a transversal',
      },
      {
        id: 'opt-d',
        label: 'D',
        text: 'Drawing two segments of equal length meeting at T',
      },
    ],
    correctOptionId: 'opt-c',
    explanation:
      'If a transversal cuts two lines so that a pair of alternate interior angles (or corresponding angles) are equal, the two lines are guaranteed to be parallel.',
    steps: [
      {
        stepNumber: 1,
        calculation: 'Pick any point P on line l (or segment ED) and draw transversal PT passing through external point T (or PF through F).',
      },
      {
        stepNumber: 2,
        calculation: 'With centre P and a convenient radius, draw an arc cutting line l at A and transversal PT at B.',
      },
      {
        stepNumber: 3,
        calculation: 'With centre T and the same radius, draw an arc crossing PT at C on the opposite side of PT (for alternate interior angles).',
      },
      {
        stepNumber: 4,
        calculation: 'Measure chord width AB on the compass; with centre C, cut the arc at D. Draw line TD ⇒ TD ∥ l because alternate interior angles are equal.',
      },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  {
    id: 'cgbse-g10-math-c13-ex3-q1-6',
    exerciseId: 'cgbse-g10-math-c13-ex3',
    batchNumber: 1,
    questionNumber: 4,
    shortLabel: '1(vi)',
    questionType: 'mcq',
    questionText:
      'To draw a perpendicular from vertex G to the line containing side HJ in an obtuse triangle △GHJ (where ∠H is obtuse), what preliminary step is needed?',
    options: [
      {
        id: 'opt-a',
        label: 'A',
        text: 'Bisect the obtuse angle ∠H before drawing any arc from G',
      },
      {
        id: 'opt-b',
        label: 'B',
        text: 'Join G to the midpoint of HJ, since the median is always perpendicular',
      },
      {
        id: 'opt-c',
        label: 'C',
        text: 'Shorten side HJ so that the altitude lands inside the triangle',
      },
      {
        id: 'opt-d',
        label: 'D',
        text: 'Extend side HJ outward (to X) so the compass arc centred at G cuts the line at two distinct points P and Q',
      },
    ],
    correctOptionId: 'opt-d',
    explanation:
      'In an obtuse triangle, the altitude from G falls outside segment HJ. Extending HJ outward to X gives the compass arc from G room to intersect the line at two distinct points P and Q.',
    steps: [
      {
        stepNumber: 1,
        calculation: 'Draw the obtuse triangle △GHJ and use a ruler to extend side HJ beyond H to a point X.',
      },
      {
        stepNumber: 2,
        calculation: 'With centre G and a radius large enough to cross line XHJ, draw an arc cutting the extended line at two points P and Q.',
      },
      {
        stepNumber: 3,
        calculation: 'With centres P and Q and radius > ½ PQ, draw arcs intersecting at K on the opposite side of XHJ from G.',
      },
      {
        stepNumber: 4,
        calculation: 'Join GK, meeting extended XH at M. Then GM ⊥ XHJ is the required altitude from vertex G.',
      },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  {
    id: 'cgbse-g10-math-c13-ex3-q2-1',
    exerciseId: 'cgbse-g10-math-c13-ex3',
    batchNumber: 2,
    questionNumber: 5,
    shortLabel: '2(i–ii)',
    questionType: 'mcq',
    questionText:
      'Given line segments AB = a and RS = b, identify the side lengths and corner angle used to construct (i) a rectangle of sides a and b, and (ii) a square of perimeter 4b.',
    options: [
      {
        id: 'opt-a',
        label: 'A',
        text: 'Rectangle has adjacent sides a and b with a 90° angle at a corner; the square of perimeter 4b has each side equal to b with 90° corner angles',
      },
      {
        id: 'opt-b',
        label: 'B',
        text: 'Rectangle has adjacent sides a/2 and b/2; the square of perimeter 4b has each side equal to 4b',
      },
      {
        id: 'opt-c',
        label: 'C',
        text: 'Rectangle has opposite sides a and b meeting at 60°; the square has side 2b with 90° corner angles',
      },
      {
        id: 'opt-d',
        label: 'D',
        text: 'Rectangle uses diagonal a and side b; the square has diagonal b and side b/2',
      },
    ],
    correctOptionId: 'opt-a',
    explanation:
      'A rectangle with sides a and b has 90° corners and opposite sides equal (a, b). A square of perimeter 4b has four equal sides of length 4b ÷ 4 = b and all angles equal to 90°.',
    steps: [
      {
        stepNumber: 1,
        calculation: '(i) Rectangle: Draw base PQ = a and construct a 90° ray PX at P using ruler and compass.',
      },
      {
        stepNumber: 2,
        calculation: 'Cut PS = b on PX. With centre S and radius a, draw an arc; with centre Q and radius b, draw an arc intersecting it at R. Join SR and QR to get rectangle PQRS.',
      },
      {
        stepNumber: 3,
        calculation: '(ii) Square of perimeter 4b: Each side = 4b ÷ 4 = b. Draw base MN = b and construct a 90° ray MY at M.',
      },
      {
        stepNumber: 4,
        calculation: 'Cut MO = b on MY. With radius b from both O and N, draw intersecting arcs at K. Join OK and NK to complete square MNKO.',
      },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  {
    id: 'cgbse-g10-math-c13-ex3-q2-3',
    exerciseId: 'cgbse-g10-math-c13-ex3',
    batchNumber: 2,
    questionNumber: 6,
    shortLabel: '2(iii)',
    questionType: 'mcq',
    questionText:
      'To construct a square whose diagonal is a given segment a, which property of a square’s diagonals is used?',
    options: [
      {
        id: 'opt-a',
        label: 'A',
        text: 'Diagonals are unequal and meet at 60°',
      },
      {
        id: 'opt-b',
        label: 'B',
        text: 'Diagonals are equal in length and perpendicularly bisect each other (draw AC = a, construct its perpendicular bisector through midpoint O, and cut OB = OD = a/2)',
      },
      {
        id: 'opt-c',
        label: 'C',
        text: 'Diagonals are parallel and do not intersect inside the square',
      },
      {
        id: 'opt-d',
        label: 'D',
        text: 'Diagonals bisect each other at 45° with lengths a and 2a',
      },
    ],
    correctOptionId: 'opt-b',
    explanation:
      'In every square, the two diagonals have equal length (BD = AC = a) and bisect each other at 90°, so drawing the perpendicular bisector of AC through midpoint O and cutting OB = OD = a/2 locates B and D.',
    steps: [
      {
        stepNumber: 1,
        calculation: 'Draw diagonal AC = a using compass transfer.',
      },
      {
        stepNumber: 2,
        calculation: 'Construct the perpendicular bisector XY of AC (radius > a/2 from A and C), crossing AC at midpoint O so OA = OC = a/2.',
      },
      {
        stepNumber: 3,
        calculation: 'Measure OA (= a/2) on the compass. With centre O, cut arcs on both sides of AC along XY at B and D so OB = OD = a/2.',
      },
      {
        stepNumber: 4,
        calculation: 'Join AB, BC, CD, and DA to form square ABCD with diagonal AC = BD = a.',
      },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  {
    id: 'cgbse-g10-math-c13-ex3-q2-4',
    exerciseId: 'cgbse-g10-math-c13-ex3',
    batchNumber: 2,
    questionNumber: 7,
    shortLabel: '2(iv)',
    questionType: 'mcq',
    questionText:
      'To construct a parallelogram PQRS with adjacent sides a and b and included angle θ (PQ = a, ∠Q = θ, QR = b), how is the fourth vertex S located?',
    options: [
      {
        id: 'opt-a',
        label: 'A',
        text: 'Draw an arc of radius b centred at R and an arc of radius a centred at P; their intersection is S',
      },
      {
        id: 'opt-b',
        label: 'B',
        text: 'Bisect ∠Q and extend the bisector to length a + b',
      },
      {
        id: 'opt-c',
        label: 'C',
        text: 'Draw an arc of radius a centred at R and an arc of radius b centred at P; their intersection is vertex S',
      },
      {
        id: 'opt-d',
        label: 'D',
        text: 'Drop a perpendicular from R to PQ and mark its foot as S',
      },
    ],
    correctOptionId: 'opt-c',
    explanation:
      'Opposite sides of a parallelogram are equal: RS = PQ = a and PS = QR = b. So S lies at distance a from R and distance b from P.',
    steps: [
      {
        stepNumber: 1,
        calculation: 'Draw base PQ = a using compass transfer.',
      },
      {
        stepNumber: 2,
        calculation: 'At Q, copy the given angle θ to draw ray QX so ∠PQX = θ.',
      },
      {
        stepNumber: 3,
        calculation: 'With centre Q and radius b, cut ray QX at R (so QR = b).',
      },
      {
        stepNumber: 4,
        calculation: 'With centre R and radius a, draw an arc; with centre P and radius b, draw an arc intersecting it at S.',
      },
      {
        stepNumber: 5,
        calculation: 'Join RS and PS. Since PQ = RS = a and QR = PS = b, PQRS is the required parallelogram.',
      },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  {
    id: 'cgbse-g10-math-c13-ex3-q3',
    exerciseId: 'cgbse-g10-math-c13-ex3',
    batchNumber: 2,
    questionNumber: 8,
    shortLabel: '3',
    questionType: 'mcq',
    questionText:
      'When constructing the circumcircle of a right-angled triangle △ABC (∠B = 90°), where does the circumcentre O lie and what is the circumradius?',
    options: [
      {
        id: 'opt-a',
        label: 'A',
        text: 'At the right-angled vertex B, with circumradius equal to AB',
      },
      {
        id: 'opt-b',
        label: 'B',
        text: 'Strictly outside the triangle beyond hypotenuse AC',
      },
      {
        id: 'opt-c',
        label: 'C',
        text: 'At the midpoint of side AB, with circumradius equal to BC/2',
      },
      {
        id: 'opt-d',
        label: 'D',
        text: 'At the midpoint of hypotenuse AC, with circumradius equal to half the hypotenuse (OA = OB = OC = AC/2)',
      },
    ],
    correctOptionId: 'opt-d',
    explanation:
      'Because the angle in a semicircle is 90°, the hypotenuse AC of a right triangle is always a diameter of its circumcircle. Hence the circumcentre O is the midpoint of AC and the circumradius is AC/2.',
    steps: [
      {
        stepNumber: 1,
        calculation: 'Construct the right-angled triangle △ABC with ∠B = 90°.',
      },
      {
        stepNumber: 2,
        calculation: 'Construct the perpendicular bisectors of any two sides (for example, AB and BC).',
      },
      {
        stepNumber: 3,
        calculation: 'Their intersection O lies exactly at the midpoint of hypotenuse AC.',
      },
      {
        stepNumber: 4,
        calculation: 'With centre O and radius OA (= OB = OC = AC/2), draw the circle passing through all three vertices A, B, and C.',
      },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  {
    id: 'cgbse-g10-math-c13-ex3-q4',
    exerciseId: 'cgbse-g10-math-c13-ex3',
    batchNumber: 3,
    questionNumber: 9,
    shortLabel: '4',
    questionType: 'mcq',
    questionText:
      'When constructing the incircle of a right-angled triangle △PQR (∠Q = 90°), how are the incentre O and inradius determined?',
    options: [
      {
        id: 'opt-a',
        label: 'A',
        text: 'Incentre O is the intersection of two interior angle bisectors (∠P and ∠Q), and the inradius is the perpendicular OL dropped from O to side PQ',
      },
      {
        id: 'opt-b',
        label: 'B',
        text: 'Incentre O is the intersection of perpendicular bisectors of sides, and the inradius is OP',
      },
      {
        id: 'opt-c',
        label: 'C',
        text: 'Incentre O is the midpoint of hypotenuse PR, and the inradius is PR/2',
      },
      {
        id: 'opt-d',
        label: 'D',
        text: 'Incentre O is at vertex Q, and the inradius is PQ',
      },
    ],
    correctOptionId: 'opt-a',
    explanation:
      'Every point on an interior angle bisector is equidistant from the two arms of the angle, so the intersection O of the bisectors of ∠P and ∠Q is equidistant from all three sides. The perpendicular OL from O to PQ is the inradius.',
    steps: [
      {
        stepNumber: 1,
        calculation: 'Construct the right-angled triangle △PQR with ∠Q = 90°.',
      },
      {
        stepNumber: 2,
        calculation: 'Construct the interior angle bisector of ∠P and the interior angle bisector of ∠Q using compass arcs.',
      },
      {
        stepNumber: 3,
        calculation: 'Mark their intersection point as the incentre O.',
      },
      {
        stepNumber: 4,
        calculation: 'From external point O, drop a perpendicular OL onto side PQ (arc from O cuts PQ at two points, then bisect that chord through O).',
      },
      {
        stepNumber: 5,
        calculation: 'With centre O and radius OL, draw the incircle touching all three sides PQ, QR, and PR internally.',
      },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  {
    id: 'cgbse-g10-math-c13-ex3-q5',
    exerciseId: 'cgbse-g10-math-c13-ex3',
    batchNumber: 3,
    questionNumber: 10,
    shortLabel: '5',
    questionType: 'mcq',
    questionText:
      'Construct both the incircle and circumcircle of an equilateral triangle △ABC. Do the incentre and circumcentre coincide at the exact same point?',
    options: [
      { id: 'opt-a', label: 'A', text: 'Yes — the incentre and circumcentre coincide at the exact same point' },
      { id: 'opt-b', label: 'B', text: 'No — the incentre and circumcentre are distinct points' },
    ],
    correctOptionId: 'opt-a',
    explanation:
      'In an equilateral triangle, every angle bisector is also the perpendicular bisector (and median/altitude) of the opposite side, so the incentre and circumcentre coincide at the exact same centre O (forming concentric circles).',
    steps: [
      {
        stepNumber: 1,
        calculation: 'Construct equilateral triangle △ABC (AB = BC = CA) using compass arcs.',
      },
      {
        stepNumber: 2,
        calculation: 'Construct the perpendicular bisectors of sides AB and BC; label their intersection O (the circumcentre).',
      },
      {
        stepNumber: 3,
        calculation: 'Construct the interior angle bisectors of ∠A and ∠B; observe that they pass directly through the exact same point O (the incentre).',
      },
      {
        stepNumber: 4,
        calculation: 'Drop perpendicular OL to side BC. Draw the incircle (centre O, radius OL) and the circumcircle (centre O, radius OA). Both circles are concentric.',
      },
      {
        stepNumber: 5,
        calculation: 'Conclusion: Yes — in an equilateral triangle, incentre = circumcentre.',
      },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  {
    id: 'cgbse-g10-math-c13-ex3-q6',
    exerciseId: 'cgbse-g10-math-c13-ex3',
    batchNumber: 3,
    questionNumber: 11,
    shortLabel: '6',
    questionType: 'mcq',
    questionText:
      'How do you construct the centre O of the unique circle passing through three non-collinear points P, Q, and R?',
    options: [
      {
        id: 'opt-a',
        label: 'A',
        text: 'Bisect angle ∠PQR and pick the midpoint of QR',
      },
      {
        id: 'opt-b',
        label: 'B',
        text: 'Draw segments PQ and QR (or PR and QR) and construct their perpendicular bisectors; their intersection O is the centre with radius OP = OQ = OR',
      },
      {
        id: 'opt-c',
        label: 'C',
        text: 'Join P to R and take its midpoint regardless of where Q is',
      },
      {
        id: 'opt-d',
        label: 'D',
        text: 'Draw a line through Q parallel to PR and choose any point on it',
      },
    ],
    correctOptionId: 'opt-b',
    explanation:
      'The perpendicular bisector of a chord always passes through the centre of the circle. Therefore the intersection O of the perpendicular bisectors of PQ and QR is equidistant from P, Q, and R (OP = OQ = OR).',
    steps: [
      {
        stepNumber: 1,
        calculation: 'Plot the three non-collinear points P, Q, and R and draw chords PQ and QR with a ruler.',
      },
      {
        stepNumber: 2,
        calculation: 'Construct the perpendicular bisector l₁ of chord PQ (using radius > ½ PQ from P and Q).',
      },
      {
        stepNumber: 3,
        calculation: 'Construct the perpendicular bisector l₂ of chord QR (using radius > ½ QR from Q and R).',
      },
      {
        stepNumber: 4,
        calculation: 'Mark the intersection of l₁ and l₂ as O. Since O lies on both perpendicular bisectors, OP = OQ = OR.',
      },
      {
        stepNumber: 5,
        calculation: 'With centre O and radius OP, draw the unique circle passing through P, Q, and R.',
      },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  {
    id: 'cgbse-g10-math-c13-ex3-q7',
    exerciseId: 'cgbse-g10-math-c13-ex3',
    batchNumber: 3,
    questionNumber: 12,
    shortLabel: '7',
    questionType: 'mcq',
    questionText:
      'Mohan wants to hoist a flag at the exact centre of his school’s circular ground with help from Zoya and Rahul. What geometric construction finds the centre?',
    options: [
      {
        id: 'opt-a',
        label: 'A',
        text: 'Stand in a straight line across one edge and pick the middle person',
      },
      {
        id: 'opt-b',
        label: 'B',
        text: 'Mark two points on the boundary and bisect the angle between them from the ground edge',
      },
      {
        id: 'opt-c',
        label: 'C',
        text: 'Mark three non-collinear points M, J, R on the circular boundary, form chords MJ and RJ, and locate the intersection O of their perpendicular bisectors',
      },
      {
        id: 'opt-d',
        label: 'D',
        text: 'Walk along the boundary measuring the circumference and mark one-third of it',
      },
    ],
    correctOptionId: 'opt-c',
    explanation:
      'Any three distinct points on a circle are non-collinear and uniquely define two chords MJ and RJ. Their perpendicular bisectors intersect at the exact centre O of the circular ground.',
    steps: [
      {
        stepNumber: 1,
        calculation: 'Have Mohan (M), Zoya/Joya (J), and Rahul (R) stand at three distinct points along the circular boundary.',
      },
      {
        stepNumber: 2,
        calculation: 'Stretch ropes/segments to form two chords MJ and RJ.',
      },
      {
        stepNumber: 3,
        calculation: 'Construct the perpendicular bisector of chord MJ and the perpendicular bisector of chord RJ.',
      },
      {
        stepNumber: 4,
        calculation: 'The two perpendicular bisectors intersect at point O, where OM = OJ = OR — the exact centre of the circular ground to hoist the flag.',
      },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
];
