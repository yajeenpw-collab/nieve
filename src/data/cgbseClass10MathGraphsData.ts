/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {
  InteractiveExerciseQuestion,
  PolynomialExerciseInfo,
} from './cgbseClass10MathPolynomialsData';

export const GRAPHS_CHAPTER_ID = 'cgbse-g10-math-c7';

export const GRAPHS_STORAGE_KEY_PREFIX =
  'nieve_cgbse_g10_math_graphs_questions_';

export const GRAPHS_EXERCISES: PolynomialExerciseInfo[] = [
  {
    id: 'cgbse-g10-math-c7-ex1',
    exerciseNumber: 1,
    title: 'Exercise 1: Linear & Non-Linear Graphs',
    description:
      'Comparing linear and non-linear graphs, plotting tables of values, slope, parabolas, and reading real-life graphs.',
  },
];

/**
 * Verified CGBSE Class 10 Mathematics Chapter 7 Exercise 1 Questions (12 items: Q1-Q10)
 * Topic: Linear & Non-Linear Graphs
 */
export const VERIFIED_GRAPHS_EX1_QUESTIONS: InteractiveExerciseQuestion[] = [
  // Q1
  {
    id: 'cgbse-g10-math-c7-ex1-q1',
    exerciseId: 'cgbse-g10-math-c7-ex1',
    batchNumber: 1,
    questionNumber: 1,
    shortLabel: '1',
    questionType: 'mcq',
    questionText:
      'Graph (A) plots plant height vs. week through (1, 2), (2, 4), (3, 6), (4, 8), (5, 10) as a straight line, while Graph (B) plots distance vs. week through (1, 1), (2, 2), (3, 2), (4, 3), (5, 6) as a broken curve. What conclusion distinguishes Graph (A) from Graph (B)?',
    options: [
      {
        id: 'opt-a',
        label: 'A',
        text: 'Both Graph (A) and Graph (B) show a constant ratio between the two quantities.',
      },
      {
        id: 'opt-b',
        label: 'B',
        text: 'In Graph (A) both quantities maintain a constant ratio (2:1), forming a straight line; in Graph (B) the ratio is not constant, forming a non-linear curve.',
      },
      {
        id: 'opt-c',
        label: 'C',
        text: 'In Graph (B) the ratio is constant (1:1), while in Graph (A) the growth changes every week.',
      },
      {
        id: 'opt-d',
        label: 'D',
        text: 'Graph (A) is a non-linear curve whereas Graph (B) is a downward-sloping straight line.',
      },
    ],
    correctOptionId: 'opt-b',
    explanation:
      'In Graph (A), height/week = 2/1 = 4/2 = 6/3 = 8/4 = 10/5 = 2 (constant 2:1 ratio), so the points lie on a straight line. In Graph (B), distance/week gives 1, 1, 2/3, 3/4, 6/5 (not constant), producing a non-linear broken curve.',
    steps: [
      { stepNumber: 1, calculation: 'Graph (A) ratios (y/x): 2/1 = 2, 4/2 = 2, 6/3 = 2, 8/4 = 2, 10/5 = 2 (constant 2:1)' },
      { stepNumber: 2, calculation: 'Graph (B) ratios (y/x): 1/1 = 1, 2/2 = 1, 2/3 ≈ 0.67, 3/4 = 0.75, 6/5 = 1.2 (not constant)' },
      { stepNumber: 3, calculation: 'Constant ratio ⇒ straight line (Graph A); varying ratio ⇒ non-linear curve (Graph B)' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q2
  {
    id: 'cgbse-g10-math-c7-ex1-q2',
    exerciseId: 'cgbse-g10-math-c7-ex1',
    batchNumber: 1,
    questionNumber: 2,
    shortLabel: '2',
    questionType: 'mcq',
    questionText:
      'A person fills 5 L of petrol in a vehicle. Remaining petrol over Days 1–5 is (1, 4), (2, 3), (3, 2), (4, 1), (5, 0). Which statement accurately describes the graph between days (x-axis) and remaining petrol (y-axis)?',
    options: [
      {
        id: 'opt-a',
        label: 'A',
        text: 'An upward-sloping straight line increasing by 1 litre per day.',
      },
      {
        id: 'opt-b',
        label: 'B',
        text: 'A horizontal straight line staying constant at 5 litres every day.',
      },
      {
        id: 'opt-c',
        label: 'C',
        text: 'A downward-sloping straight line decreasing uniformly by 1 litre per day, reaching 0 litres on Day 5.',
      },
      {
        id: 'opt-d',
        label: 'D',
        text: 'A U-shaped curve that drops to 0 on Day 3 and rises again on Day 5.',
      },
    ],
    correctOptionId: 'opt-c',
    explanation:
      'Each day the remaining petrol drops by exactly 1 L, giving a constant negative slope of -1 L/day from (0, 5) through (1, 4), (2, 3), (3, 2), (4, 1) down to (5, 0).',
    steps: [
      { stepNumber: 1, calculation: 'Points: (1, 4), (2, 3), (3, 2), (4, 1), (5, 0)' },
      { stepNumber: 2, calculation: 'Rate of change: (3 - 4)/(2 - 1) = (2 - 3)/(3 - 2) = (0 - 1)/(5 - 4) = -1 L/day' },
      { stepNumber: 3, calculation: 'Constant negative rate ⇒ downward-sloping straight line reaching 0 L on Day 5' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q3
  {
    id: 'cgbse-g10-math-c7-ex1-q3',
    exerciseId: 'cgbse-g10-math-c7-ex1',
    batchNumber: 1,
    questionNumber: 3,
    shortLabel: '3',
    questionType: 'expression',
    questionText:
      'Simple interest on ₹300 at 5% p.a. for t = 0, 1, 2, 3, 4, 5 years is ₹0, ₹15, ₹30, ₹45, ₹60, ₹75. Find the constant slope (annual simple interest rate of change) of this straight-line graph.',
    givenItems: [
      { label: 'Principal (P)', value: '₹300', tone: 'blue' },
      { label: 'Rate (R)', value: '5% p.a.', tone: 'indigo' },
      { label: 'Points (t, SI)', value: '(0, 0) to (5, 75)', tone: 'emerald' },
    ],
    answerLabel: 'Constant slope (₹/year)',
    answerPlaceholder: 'Enter slope value',
    unitSuffix: '₹/year',
    expectedAnswer: '15',
    formulaHeading: 'SI = (P × R × t) / 100 = 15t',
    solutionWorking: [
      'SI = (300 × 5 × t) / 100 = 15t, a linear relation passing through the origin (0, 0).',
      'Slope = (Y₂ - Y₁) / (X₂ - X₁) = (75 - 0) / (5 - 0) = 15 ₹/year.',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: 'SI = (300 × 5 × t) / 100 = 15t' },
      { stepNumber: 2, calculation: 'Since SI = 0 when t = 0, the straight line passes through the origin (0, 0)' },
      { stepNumber: 3, calculation: 'Slope = (15 - 0) / (1 - 0) = (75 - 0) / (5 - 0) = 15 ₹/year' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q4
  {
    id: 'cgbse-g10-math-c7-ex1-q4',
    exerciseId: 'cgbse-g10-math-c7-ex1',
    batchNumber: 2,
    questionNumber: 4,
    shortLabel: '4',
    questionType: 'mcq',
    questionText:
      'For integers x from -4 to +4, a graph is plotted between x (x-axis) and x² (y-axis). Identify the correct values at x = -4, 0, 4 and the resulting graph shape.',
    options: [
      {
        id: 'opt-a',
        label: 'A',
        text: '(-4, -16), (0, 0), and (4, 16) — a straight line passing through the origin',
      },
      {
        id: 'opt-b',
        label: 'B',
        text: '(-4, 16), (0, 0), and (4, 6) — an asymmetric curve flattening on the right',
      },
      {
        id: 'opt-c',
        label: 'C',
        text: '(-4, 8), (0, 0), and (4, 8) — a V-shaped graph opening upwards',
      },
      {
        id: 'opt-d',
        label: 'D',
        text: '(-4, 16), (0, 0), and (4, 16) — a symmetric U-shaped curved graph (parabola) opening upwards',
      },
    ],
    correctOptionId: 'opt-d',
    explanation:
      'Since the square of any real number is non-negative, (-4)² = 16, 0² = 0, and 4² = 16 (not 6). The plotted points are symmetric about the y-axis, forming a U-shaped parabola opening upwards.',
    steps: [
      {
        stepNumber: 1,
        calculation:
          'Table of (x, x²): (-4, 16), (-3, 9), (-2, 4), (-1, 1), (0, 0), (1, 1), (2, 4), (3, 9), (4, 16)',
      },
      {
        stepNumber: 2,
        calculation: 'Note: 4² = 4 × 4 = 16 (not 6), matching (-4)² = 16 by symmetry',
      },
      {
        stepNumber: 3,
        calculation: 'Joining these points gives a smooth symmetric U-shaped curve (parabola) opening upwards',
      },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q5
  {
    id: 'cgbse-g10-math-c7-ex1-q5',
    exerciseId: 'cgbse-g10-math-c7-ex1',
    batchNumber: 2,
    questionNumber: 5,
    shortLabel: '5',
    questionType: 'mcq',
    questionText:
      'Onion consumption of a family over 5 weeks is given by (1, 1), (2, 2), (3, 3), (4, 4), (5, 5) (week vs. kg). What type of graph is formed and what does it show?',
    options: [
      {
        id: 'opt-a',
        label: 'A',
        text: 'A straight line increasing uniformly at a constant rate of 1 kg per week.',
      },
      {
        id: 'opt-b',
        label: 'B',
        text: 'A curved graph showing accelerating consumption each week.',
      },
      {
        id: 'opt-c',
        label: 'C',
        text: 'A downward-sloping line decreasing by 1 kg per week.',
      },
      {
        id: 'opt-d',
        label: 'D',
        text: 'A vertical line parallel to the y-axis.',
      },
    ],
    correctOptionId: 'opt-a',
    explanation:
      'Each week, total onion consumption increases by 1 kg (y = x). Since the slope (1 kg/week) is constant, the graph is a straight line rising uniformly.',
    steps: [
      { stepNumber: 1, calculation: 'Points: (1, 1), (2, 2), (3, 3), (4, 4), (5, 5)' },
      { stepNumber: 2, calculation: 'Slope = (y₂ - y₁)/(x₂ - x₁) = (2 - 1)/(2 - 1) = 1 kg/week (constant)' },
      { stepNumber: 3, calculation: 'Straight line increasing uniformly at 1 kg per week' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q6(i)
  {
    id: 'cgbse-g10-math-c7-ex1-q6-1',
    exerciseId: 'cgbse-g10-math-c7-ex1',
    batchNumber: 2,
    questionNumber: 6,
    shortLabel: '6(i)',
    questionType: 'mcq',
    questionText:
      'The speed s (cm/s) of ants relates to temperature t (°C) by s = (t - 20)/5. For t = 25°, 30°, 35°, 40°, identify the axis choices and plotted (t, s) points.',
    options: [
      {
        id: 'opt-a',
        label: 'A',
        text: 'x-axis: Speed (cm/s), y-axis: Temperature (°C); points (25, 1), (30, 2), (35, 3), (40, 4)',
      },
      {
        id: 'opt-b',
        label: 'B',
        text: 'x-axis: Temperature (°C), y-axis: Speed (cm/s); points (25, 1), (30, 2), (35, 3), (40, 4)',
      },
      {
        id: 'opt-c',
        label: 'C',
        text: 'x-axis: Temperature (°C), y-axis: Speed (cm/s); points (25, 5), (30, 6), (35, 7), (40, 8)',
      },
      {
        id: 'opt-d',
        label: 'D',
        text: 'x-axis: Temperature (°C), y-axis: Speed (cm/s); points (25, 0), (30, 1), (35, 2), (40, 3)',
      },
    ],
    correctOptionId: 'opt-b',
    explanation:
      'Temperature t is the independent variable (x-axis) and speed s is the dependent variable (y-axis). Substituting t = 25, 30, 35, 40 into s = (t - 20)/5 gives s = 1, 2, 3, 4 cm/s.',
    steps: [
      { stepNumber: 1, calculation: 'Axes: x-axis = Temperature (°C), y-axis = Speed (cm/s)' },
      { stepNumber: 2, calculation: 'Suggested scale: x-axis: 1 unit = 5°C, y-axis: 1 unit = 1 cm/s' },
      { stepNumber: 3, calculation: 'At t = 25: s = (25 - 20)/5 = 1; t = 30: s = 2; t = 35: s = 3; t = 40: s = 4' },
      { stepNumber: 4, calculation: 'Plotted points (t, s): (25, 1), (30, 2), (35, 3), (40, 4)' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q6(ii)
  {
    id: 'cgbse-g10-math-c7-ex1-q6-2',
    exerciseId: 'cgbse-g10-math-c7-ex1',
    batchNumber: 3,
    questionNumber: 7,
    shortLabel: '6(ii)',
    questionType: 'dual-input',
    questionText:
      'Using s = (t - 20)/5, enter: (1) the temperature (°C) where ant speed is 2.5 cm/s, and (2) the increase in ant speed (cm/s) when temperature rises from 30°C to 40°C.',
    givenItems: [
      { label: 'Formula', value: 's = (t - 20)/5', tone: 'blue' },
      { label: 'Target Speed', value: '2.5 cm/s', tone: 'indigo' },
      { label: 'Temp Range', value: '30°C to 40°C', tone: 'amber' },
    ],
    fieldA: { label: 'Temperature (°C) at s = 2.5', placeholder: 'Enter temperature', expected: '32.5' },
    fieldB: { label: 'Speed increase (cm/s)', placeholder: 'Enter speed increase', expected: '2' },
    formulaHeading: 's = (t - 20)/5',
    solutionWorking: [
      '(1) Put s = 2.5: 2.5 = (t - 20)/5 ⇒ t - 20 = 12.5 ⇒ t = 32.5°C (or 65/2°C).',
      '(2) At t = 30°C, s = (30 - 20)/5 = 2 cm/s. At t = 40°C, s = (40 - 20)/5 = 4 cm/s.',
      'Net increase in speed = 4 - 2 = 2 cm/s.',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: '2.5 = (t - 20)/5 ⇒ t - 20 = 12.5 ⇒ t = 32.5°C (65/2°C)' },
      { stepNumber: 2, calculation: 'At 30°C: s = 2 cm/s; at 40°C: s = 4 cm/s' },
      { stepNumber: 3, calculation: 'Increase in speed = 4 - 2 = 2 cm/s' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q7
  {
    id: 'cgbse-g10-math-c7-ex1-q7',
    exerciseId: 'cgbse-g10-math-c7-ex1',
    batchNumber: 3,
    questionNumber: 8,
    shortLabel: '7',
    questionType: 'mcq',
    questionText:
      "Anita's musical-pipe table relates pitch (cycles/sec) and pipe length (cm): (64, 80), (128, 41), (192, 26), (261, 19), (300, 18), (395, 13), (438, 12), (512, 10). From the textbook curve, estimate (i) pipe length for a pitch of 160 cycles/sec, and (ii) pitch for a 60 cm long pipe.",
    options: [
      { id: 'opt-a', label: 'A', text: 'Pipe length ≈ 20 cm; Pitch ≈ 150 cycles/sec' },
      { id: 'opt-b', label: 'B', text: 'Pipe length ≈ 45 cm; Pitch ≈ 120 cycles/sec' },
      { id: 'opt-c', label: 'C', text: 'Pipe length ≈ 34 cm; Pitch ≈ 90 cycles/sec' },
      { id: 'opt-d', label: 'D', text: 'Pipe length ≈ 60 cm; Pitch ≈ 40 cycles/sec' },
    ],
    correctOptionId: 'opt-c',
    explanation:
      'Pitch and pipe length vary inversely (product ≈ 5120–5400). At pitch = 160 cycles/sec (midway between 128 and 192), the smooth textbook curve reads length ≈ 34 cm. At length = 60 cm (between 80 and 41), the curve reads pitch ≈ 90 cycles/sec.',
    steps: [
      { stepNumber: 1, calculation: 'Observe inverse curve: as pitch rises from 64 to 512, pipe length falls from 80 to 10' },
      { stepNumber: 2, calculation: 'At pitch = 160 cycles/sec (between 128 and 192): curve gives pipe length ≈ 34 cm' },
      { stepNumber: 3, calculation: 'At length = 60 cm (between 80 cm and 41 cm): curve gives pitch ≈ 90 cycles/sec' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q8
  {
    id: 'cgbse-g10-math-c7-ex1-q8',
    exerciseId: 'cgbse-g10-math-c7-ex1',
    batchNumber: 3,
    questionNumber: 9,
    shortLabel: '8',
    questionType: 'mcq',
    questionText:
      'Table A pairs circle radius r = 2, 4, 6, 8, 10 cm with circumference 2πr = 4π, 8π, 12π, 16π, 20π cm. Table B pairs r = 1, 2, 3, 4, 5 cm with area πr² = π, 4π, 9π, 16π, 25π sq. cm. In which table is (Y₂ - Y₁)/(X₂ - X₁) constant?',
    options: [
      {
        id: 'opt-a',
        label: 'A',
        text: 'Only Table A (constant slope 2π -> straight line); Table B has varying slopes 3π, 5π, 7π, 9π (non-linear curve).',
      },
      {
        id: 'opt-b',
        label: 'B',
        text: 'Only Table B (constant slope π -> straight line); Table A has varying slopes.',
      },
      {
        id: 'opt-c',
        label: 'C',
        text: 'Both Table A and Table B have constant slopes.',
      },
      {
        id: 'opt-d',
        label: 'D',
        text: 'Neither Table A nor Table B has a constant slope.',
      },
    ],
    correctOptionId: 'opt-a',
    explanation:
      'In Table A, (Y₂ - Y₁)/(X₂ - X₁) = (8π - 4π)/(4 - 2) = 2π for every consecutive pair (linear straight line). In Table B, consecutive slopes are 3π, 5π, 7π, and 9π (non-linear curve).',
    steps: [
      { stepNumber: 1, calculation: 'Table A: (8π-4π)/(4-2) = 2π, (12π-8π)/(6-4) = 2π, (16π-12π)/(8-6) = 2π, (20π-16π)/(10-8) = 2π' },
      { stepNumber: 2, calculation: 'Table B: (4π-π)/(2-1) = 3π, (9π-4π)/(3-2) = 5π, (16π-9π)/(4-3) = 7π, (25π-16π)/(5-4) = 9π' },
      { stepNumber: 3, calculation: 'Only Table A has a constant slope (2π), so only Table A gives a straight line' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q9
  {
    id: 'cgbse-g10-math-c7-ex1-q9',
    exerciseId: 'cgbse-g10-math-c7-ex1',
    batchNumber: 4,
    questionNumber: 10,
    shortLabel: '9',
    questionType: 'mcq',
    questionText:
      "A city's daily temperature graph records (12 am, 26°C), (6 am, 23°C), (12 noon, 30°C), (3 pm, 32°C), (9 pm, 29°C). Match all 5 readings: (i) 6 am, (ii) 3 pm, (iii) time when temperature was 30°C, (iv) 12 midnight, and (v) 9 pm.",
    options: [
      { id: 'opt-a', label: 'A', text: '(i) 26°C, (ii) 30°C, (iii) 3:00 pm, (iv) 23°C, (v) 29°C' },
      { id: 'opt-b', label: 'B', text: '(i) 23°C, (ii) 32°C, (iii) 12:00 noon, (iv) 26°C, (v) 29°C' },
      { id: 'opt-c', label: 'C', text: '(i) 23°C, (ii) 29°C, (iii) 12:00 noon, (iv) 26°C, (v) 32°C' },
      { id: 'opt-d', label: 'D', text: '(i) 29°C, (ii) 32°C, (iii) 6:00 am, (iv) 26°C, (v) 23°C' },
    ],
    correctOptionId: 'opt-b',
    explanation:
      'Reading each coordinate pair directly: 6 am → 23°C, 3 pm → 32°C, 30°C → 12:00 noon, 12 midnight (12 am) → 26°C, and 9 pm → 29°C.',
    steps: [
      { stepNumber: 1, calculation: '(i) At 6 am: 23°C  |  (ii) At 3 pm: 32°C' },
      { stepNumber: 2, calculation: '(iii) Temperature 30°C occurs at 12:00 noon' },
      { stepNumber: 3, calculation: '(iv) At 12 midnight (12 am): 26°C  |  (v) At 9 pm: 29°C' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q10(i)
  {
    id: 'cgbse-g10-math-c7-ex1-q10-1',
    exerciseId: 'cgbse-g10-math-c7-ex1',
    batchNumber: 4,
    questionNumber: 11,
    shortLabel: '10(i)',
    questionType: 'mcq',
    questionText:
      "A city's daily air-pollution graph records (1 am, 240 PPM), (4 am, 180 PPM), (8 am, 180 PPM), (12 noon, 220 PPM), (4 pm, 150 PPM), (6 pm, 130 PPM). Identify (i) pollution at 8 am, (ii) time of peak pollution, and (iii) pollution at 4 pm.",
    options: [
      { id: 'opt-a', label: 'A', text: '(i) 220 PPM, (ii) 12 noon, (iii) 130 PPM' },
      { id: 'opt-b', label: 'B', text: '(i) 180 PPM, (ii) 4 am, (iii) 150 PPM' },
      { id: 'opt-c', label: 'C', text: '(i) 150 PPM, (ii) 1 am, (iii) 180 PPM' },
      { id: 'opt-d', label: 'D', text: '(i) 180 PPM, (ii) 1 am, (iii) 150 PPM' },
    ],
    correctOptionId: 'opt-d',
    explanation:
      'From the recorded readings: at 8 am pollution is 180 PPM, the maximum (peak) pollution of 240 PPM occurs at 1 am, and at 4 pm pollution is 150 PPM.',
    steps: [
      { stepNumber: 1, calculation: '(i) Pollution at 8 am = 180 PPM' },
      { stepNumber: 2, calculation: '(ii) Highest reading is 240 PPM at 1 am' },
      { stepNumber: 3, calculation: '(iii) Pollution at 4 pm = 150 PPM' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q10(ii)
  {
    id: 'cgbse-g10-math-c7-ex1-q10-2',
    exerciseId: 'cgbse-g10-math-c7-ex1',
    batchNumber: 4,
    questionNumber: 12,
    shortLabel: '10(ii)',
    questionType: 'dual-input',
    questionText:
      'Using the air-pollution readings (1 am, 240), (4 am, 180), (8 am, 180), (12 noon, 220), (4 pm, 150), (6 pm, 130) (in PPM), compute: (1) difference in pollution from 12 noon to 6 pm, and (2) drop in pollution from 1 am to 4 am.',
    givenItems: [
      { label: '1 am → 4 am', value: '240 → 180 PPM', tone: 'blue' },
      { label: '12 noon → 6 pm', value: '220 → 130 PPM', tone: 'indigo' },
    ],
    fieldA: { label: 'Diff: 12 noon to 6 pm (PPM)', placeholder: 'Enter difference', expected: '90' },
    fieldB: { label: 'Drop: 1 am to 4 am (PPM)', placeholder: 'Enter drop', expected: '60' },
    formulaHeading: 'Difference = Initial reading − Final reading',
    solutionWorking: [
      '(1) From 12 noon to 6 pm: 220 - 130 = 90 PPM.',
      '(2) From 1 am to 4 am: 240 - 180 = 60 PPM.',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: '12 noon (220 PPM) − 6 pm (130 PPM) = 90 PPM' },
      { stepNumber: 2, calculation: '1 am (240 PPM) − 4 am (180 PPM) = 60 PPM' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
];
