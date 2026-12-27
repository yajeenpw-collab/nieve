/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {
  InteractiveExerciseQuestion,
  PolynomialExerciseInfo,
} from './cgbseClass10MathPolynomialsData';

export const DATA_ANALYSIS_CHAPTER_ID = 'cgbse-g10-math-c16';

export const DATA_ANALYSIS_STORAGE_KEY_PREFIX =
  'nieve_cgbse_g10_math_data_analysis_questions_';

export const DATA_ANALYSIS_EXERCISES: PolynomialExerciseInfo[] = [
  {
    id: 'cgbse-g10-math-c16-ex1',
    exerciseNumber: 1,
    title: 'Exercise 1: Mean, Median & Mode of Ungrouped Data',
    description:
      'Choosing the right measure of central tendency and calculating mean, median, and mode for ungrouped data.',
  },
  {
    id: 'cgbse-g10-math-c16-ex2',
    exerciseNumber: 2,
    title: 'Exercise 2: Mean, Median & Mode of Grouped Data',
    description:
      'Frequency distribution tables, computing mean, mode, and median for grouped classes, and drawing data conclusions.',
  },
];

const Q1_OPTIONS = [
  { id: 'opt-a', label: 'A', text: 'Arithmetic Mean' },
  { id: 'opt-b', label: 'B', text: 'Median' },
  { id: 'opt-c', label: 'C', text: 'Mode' },
  { id: 'opt-d', label: 'D', text: 'None of these' },
];

/**
 * Exercise 1: Mean, Median & Mode of Ungrouped Data (13 Qs: Q1(i)–(vii), Q2–Q7)
 */
export const VERIFIED_DATA_ANALYSIS_EX1_QUESTIONS: InteractiveExerciseQuestion[] = [
  {
    id: 'cgbse-g10-math-c16-ex1-q1-1',
    exerciseId: 'cgbse-g10-math-c16-ex1',
    batchNumber: 1,
    questionNumber: 1,
    shortLabel: '1(i)',
    questionType: 'mcq',
    questionText:
      'Which measure of central tendency helps find the most popular newspaper in a state?',
    options: Q1_OPTIONS,
    correctOptionId: 'opt-c',
    explanation:
      'Popularity depends on which newspaper has the highest frequency (largest circulation/readership), which is given by the Mode.',
    steps: [
      { stepNumber: 1, calculation: 'Identify what is being asked: the single newspaper read most frequently.' },
      { stepNumber: 2, calculation: 'The value with the highest frequency in a data set is the Mode.' },
      { stepNumber: 3, calculation: 'Therefore, the correct measure is Mode.' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  {
    id: 'cgbse-g10-math-c16-ex1-q1-2',
    exerciseId: 'cgbse-g10-math-c16-ex1',
    batchNumber: 1,
    questionNumber: 2,
    shortLabel: '1(ii)',
    questionType: 'mcq',
    questionText:
      'Which measure of central tendency helps find the average rainfall in a month?',
    options: Q1_OPTIONS,
    correctOptionId: 'opt-a',
    explanation:
      'To find the average daily rainfall over a month, we sum the daily rainfall values and divide by the number of days — that is the Arithmetic Mean.',
    steps: [
      { stepNumber: 1, calculation: 'Average rainfall = (Sum of daily rainfall) ÷ (Number of days).' },
      { stepNumber: 2, calculation: 'Sum of all observations divided by count is the Arithmetic Mean.' },
      { stepNumber: 3, calculation: 'Therefore, the correct measure is Arithmetic Mean.' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  {
    id: 'cgbse-g10-math-c16-ex1-q1-3',
    exerciseId: 'cgbse-g10-math-c16-ex1',
    batchNumber: 1,
    questionNumber: 3,
    shortLabel: '1(iii)',
    questionType: 'mcq',
    questionText:
      '100 students took an exam. Which measure identifies the cut-off separating the top 50 performers from the remaining 50?',
    options: Q1_OPTIONS,
    correctOptionId: 'opt-b',
    explanation:
      'The Median divides an ordered data set into two equal halves, so it gives the exact cut-off between the top 50% and bottom 50% of students.',
    steps: [
      { stepNumber: 1, calculation: 'Arrange the 100 exam scores in ascending or descending order.' },
      { stepNumber: 2, calculation: 'We need the positional middle value separating 50 students above and 50 below.' },
      { stepNumber: 3, calculation: 'The measure that splits ordered data into two equal halves is the Median.' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  {
    id: 'cgbse-g10-math-c16-ex1-q1-4',
    exerciseId: 'cgbse-g10-math-c16-ex1',
    batchNumber: 1,
    questionNumber: 4,
    shortLabel: '1(iv)',
    questionType: 'mcq',
    questionText:
      'Which measure of central tendency helps find the average price of petrol during January?',
    options: Q1_OPTIONS,
    correctOptionId: 'opt-a',
    explanation:
      'The average price over the 31 days of January is obtained by dividing the sum of daily petrol prices by 31, which is the Arithmetic Mean.',
    steps: [
      { stepNumber: 1, calculation: 'Average price = (Sum of daily petrol prices in January) ÷ 31.' },
      { stepNumber: 2, calculation: 'This calculation directly defines the Arithmetic Mean.' },
      { stepNumber: 3, calculation: 'Therefore, the correct measure is Arithmetic Mean.' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  {
    id: 'cgbse-g10-math-c16-ex1-q1-5',
    exerciseId: 'cgbse-g10-math-c16-ex1',
    batchNumber: 1,
    questionNumber: 5,
    shortLabel: '1(v)',
    questionType: 'mcq',
    questionText:
      'Which measure of central tendency helps find which cricketer has taken the highest number of wickets in international cricket so far?',
    options: Q1_OPTIONS,
    correctOptionId: 'opt-d',
    explanation:
      'Finding the single cricketer with the highest wicket total requires finding the maximum value in the data set — not a measure of central tendency (Mean, Median, or Mode). Therefore, the answer is None of these.',
    steps: [
      { stepNumber: 1, calculation: 'The question asks for the single maximum value (highest wickets taken), not a typical/central value.' },
      { stepNumber: 2, calculation: 'Arithmetic Mean finds an average, Median finds the middle position, and Mode finds the most repeated value — none of them find the maximum.' },
      { stepNumber: 3, calculation: 'Therefore, the correct option is None of these.' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  {
    id: 'cgbse-g10-math-c16-ex1-q1-6',
    exerciseId: 'cgbse-g10-math-c16-ex1',
    batchNumber: 1,
    questionNumber: 6,
    shortLabel: '1(vi)',
    questionType: 'mcq',
    questionText:
      'Which measure of central tendency helps decide how many chapatis are needed for 20 guests at a feast?',
    options: Q1_OPTIONS,
    correctOptionId: 'opt-a',
    explanation:
      'To estimate total chapatis for 20 guests, we multiply the average number of chapatis eaten per guest (Arithmetic Mean) by 20.',
    steps: [
      { stepNumber: 1, calculation: 'Total chapatis needed = (Average chapatis per guest) × 20.' },
      { stepNumber: 2, calculation: 'The average quantity per person is found using the Arithmetic Mean.' },
      { stepNumber: 3, calculation: 'Therefore, the correct measure is Arithmetic Mean.' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  {
    id: 'cgbse-g10-math-c16-ex1-q1-7',
    exerciseId: 'cgbse-g10-math-c16-ex1',
    batchNumber: 1,
    questionNumber: 7,
    shortLabel: '1(vii)',
    questionType: 'mcq',
    questionText:
      'Which measure of central tendency helps find which single month receives the highest rainfall?',
    options: Q1_OPTIONS,
    correctOptionId: 'opt-d',
    explanation:
      'Identifying the month with the highest rainfall requires finding the maximum value, not Arithmetic Mean, Median, or Mode. Therefore, the correct choice is None of these.',
    steps: [
      { stepNumber: 1, calculation: 'We are looking for the single month with the maximum rainfall reading.' },
      { stepNumber: 2, calculation: 'Mean, Median, and Mode measure central tendency, not the maximum observation.' },
      { stepNumber: 3, calculation: 'Therefore, the correct option is None of these.' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  {
    id: 'cgbse-g10-math-c16-ex1-q2',
    exerciseId: 'cgbse-g10-math-c16-ex1',
    batchNumber: 2,
    questionNumber: 8,
    shortLabel: '2',
    questionType: 'expression',
    questionText:
      'Monthly rainfall (in mm) recorded over 10 months is: 243.50, 266.00, 347.70, 240.00, 325.20, 264.80, 356.30, 211.60, 246.90, 282.70. Find the average monthly rainfall.',
    givenItems: [
      { label: 'Observations (n)', value: '10 months', tone: 'blue' },
      { label: 'Unit', value: 'mm', tone: 'indigo' },
    ],
    answerLabel: 'Average monthly rainfall (mm)',
    answerPlaceholder: 'Enter mean rainfall',
    unitSuffix: 'mm',
    expectedAnswer: '278.47',
    formulaHeading: 'Mean = (Sum of observations) ÷ n',
    solutionWorking: [
      'Sum of rainfall = 243.50 + 266.00 + 347.70 + 240.00 + 325.20 + 264.80 + 356.30 + 211.60 + 246.90 + 282.70 = 2784.70 mm.',
      'Number of months n = 10.',
      'Mean = 2784.7 / 10 = 278.47 mm.',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: 'Sum = 243.50 + 266.00 + 347.70 + 240.00 + 325.20 + 264.80 + 356.30 + 211.60 + 246.90 + 282.70 = 2784.7' },
      { stepNumber: 2, calculation: 'Mean = 2784.7 / 10 = 278.47 mm' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  {
    id: 'cgbse-g10-math-c16-ex1-q3',
    exerciseId: 'cgbse-g10-math-c16-ex1',
    batchNumber: 2,
    questionNumber: 9,
    shortLabel: '3',
    questionType: 'expression',
    questionText:
      'Find the arithmetic mean of the first 10 even natural numbers (2, 4, 6, 8, 10, 12, 14, 16, 18, 20).',
    givenItems: [
      { label: 'Data set', value: '2, 4, 6, ..., 20', tone: 'blue' },
      { label: 'Count (n)', value: '10', tone: 'indigo' },
    ],
    answerLabel: 'Arithmetic mean',
    answerPlaceholder: 'Enter mean value',
    expectedAnswer: '11',
    formulaHeading: 'Mean = (Sum of observations) ÷ n',
    solutionWorking: [
      'First 10 even natural numbers: 2, 4, 6, 8, 10, 12, 14, 16, 18, 20.',
      'Sum = 2 + 4 + 6 + 8 + 10 + 12 + 14 + 16 + 18 + 20 = 110.',
      'Arithmetic Mean = 110 / 10 = 11.',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: 'List the first 10 even natural numbers: 2, 4, 6, 8, 10, 12, 14, 16, 18, 20' },
      { stepNumber: 2, calculation: 'Sum = 110, n = 10' },
      { stepNumber: 3, calculation: 'Mean = 110 / 10 = 11' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  {
    id: 'cgbse-g10-math-c16-ex1-q4',
    exerciseId: 'cgbse-g10-math-c16-ex1',
    batchNumber: 2,
    questionNumber: 10,
    shortLabel: '4',
    questionType: 'expression',
    questionText:
      'The prices of rice per kg in 5 cities A, B, C, D, and E are ₹25, ₹28, ₹30, ₹31, and ₹32 respectively. Find the average price of rice.',
    givenItems: [
      { label: 'Prices (₹)', value: '25, 28, 30, 31, 32', tone: 'blue' },
      { label: 'Cities (n)', value: '5', tone: 'emerald' },
    ],
    answerLabel: 'Average price (₹)',
    answerPlaceholder: 'Enter average price',
    unitSuffix: '₹',
    expectedAnswer: '29.20',
    alternateExpectedAnswers: ['29.2', '146/5'],
    formulaHeading: 'Mean = (Sum of prices) ÷ 5',
    solutionWorking: [
      'Sum of prices = 25 + 28 + 30 + 31 + 32 = ₹146.',
      'Number of cities n = 5.',
      'Average price = 146 / 5 = ₹29.20.',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: 'Sum = 25 + 28 + 30 + 31 + 32 = 146' },
      { stepNumber: 2, calculation: 'Mean = 146 / 5 = ₹29.20' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  {
    id: 'cgbse-g10-math-c16-ex1-q5',
    exerciseId: 'cgbse-g10-math-c16-ex1',
    batchNumber: 2,
    questionNumber: 11,
    shortLabel: '5',
    questionType: 'mcq',
    questionText:
      'Olympic high-jump winning heights (in m) from 1960 to 2004 are: 1.85, 1.90, 1.82, 1.92, 1.93, 1.97, 2.02, 2.03, 2.02, 2.05, 2.01, 2.06. Find the Mean, Mode, and Median.',
    options: [
      { id: 'opt-a', label: 'A', text: 'Mean = 1.965 m, Mode = 2.02 m, Median = 1.99 m' },
      { id: 'opt-b', label: 'B', text: 'Mean = 1.965 m, Mode = 2.02 m, Median = 1.97 m' },
      { id: 'opt-c', label: 'C', text: 'Mean = 1.99 m, Mode = 2.02 m, Median = 1.965 m' },
      { id: 'opt-d', label: 'D', text: 'Mean = 1.95 m, Mode = 2.01 m, Median = 1.99 m' },
    ],
    correctOptionId: 'opt-a',
    explanation:
      'Sorting the 12 heights gives 1.82, 1.85, 1.90, 1.92, 1.93, 1.97, 2.01, 2.02, 2.02, 2.03, 2.05, 2.06. Sum = 23.58 so Mean = 23.58/12 = 1.965 m; Mode = 2.02 m (appears twice); Median = (1.97 + 2.01)/2 = 1.99 m.',
    steps: [
      { stepNumber: 1, calculation: 'Sorted list (n = 12): 1.82, 1.85, 1.90, 1.92, 1.93, 1.97, 2.01, 2.02, 2.02, 2.03, 2.05, 2.06' },
      { stepNumber: 2, calculation: 'Mean = Sum / 12 = 23.58 / 12 = 1.965 m' },
      { stepNumber: 3, calculation: 'Mode = 2.02 m (highest frequency: 2 times)' },
      { stepNumber: 4, calculation: 'Median = (6th + 7th term) / 2 = (1.97 + 2.01) / 2 = 3.98 / 2 = 1.99 m' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  {
    id: 'cgbse-g10-math-c16-ex1-q6',
    exerciseId: 'cgbse-g10-math-c16-ex1',
    batchNumber: 2,
    questionNumber: 12,
    shortLabel: '6',
    questionType: 'expression',
    questionText:
      'The weights (in kg) of 8 students are: 30, 32, 33, 38, 37, 41, 35, 40. Find the average weight of the students.',
    givenItems: [
      { label: 'Weights (kg)', value: '30, 32, 33, 38, 37, 41, 35, 40', tone: 'blue' },
      { label: 'Students (n)', value: '8', tone: 'indigo' },
    ],
    answerLabel: 'Average weight (kg)',
    answerPlaceholder: 'Enter average weight',
    unitSuffix: 'kg',
    expectedAnswer: '35.75',
    formulaHeading: 'Mean = (Sum of weights) ÷ 8',
    solutionWorking: [
      'Sum of weights = 30 + 32 + 33 + 38 + 37 + 41 + 35 + 40 = 286 kg.',
      'Number of students n = 8.',
      'Average weight = 286 / 8 = 35.75 kg.',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: 'Sum = 30 + 32 + 33 + 38 + 37 + 41 + 35 + 40 = 286 kg' },
      { stepNumber: 2, calculation: 'Mean = 286 / 8 = 35.75 kg' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  {
    id: 'cgbse-g10-math-c16-ex1-q7',
    exerciseId: 'cgbse-g10-math-c16-ex1',
    batchNumber: 2,
    questionNumber: 13,
    shortLabel: '7',
    questionType: 'expression',
    questionText:
      'The enrolment of students in a school over 5 consecutive years was 1150, 1250, 1360, 1275, and 1310. Find the average number of students per year.',
    givenItems: [
      { label: 'Enrolment', value: '1150, 1250, 1360, 1275, 1310', tone: 'blue' },
      { label: 'Years (n)', value: '5', tone: 'indigo' },
    ],
    answerLabel: 'Average number of students',
    answerPlaceholder: 'Enter average count',
    unitSuffix: 'students',
    expectedAnswer: '1269',
    formulaHeading: 'Mean = (Sum of enrolments) ÷ 5',
    solutionWorking: [
      'Sum = 1150 + 1250 + 1360 + 1275 + 1310 = 6345.',
      'Number of years n = 5.',
      'Average number of students = 6345 / 5 = 1269.',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: 'Sum = 1150 + 1250 + 1360 + 1275 + 1310 = 6345' },
      { stepNumber: 2, calculation: 'Mean = 6345 / 5 = 1269 students' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
];

/**
 * Exercise 2: Mean, Median & Mode of Grouped Data (5 Qs: Q1–Q5)
 */
export const VERIFIED_DATA_ANALYSIS_EX2_QUESTIONS: InteractiveExerciseQuestion[] = [
  {
    id: 'cgbse-g10-math-c16-ex2-q1',
    exerciseId: 'cgbse-g10-math-c16-ex2',
    batchNumber: 1,
    questionNumber: 1,
    shortLabel: '1',
    questionType: 'expression',
    questionText:
      'The percentage of female teachers across 35 states is distributed as follows: 15–25: 6 | 25–35: 11 | 35–45: 7 | 45–55: 4 | 55–65: 4 | 65–75: 2 | 75–85: 1. Find the mean percentage of female teachers (to 2 decimal places or as an exact fraction).',
    givenItems: [
      { label: '15–25 | 25–35 | 35–45', value: '6 | 11 | 7', tone: 'blue' },
      { label: '45–55 | 55–65', value: '4 | 4', tone: 'indigo' },
      { label: '65–75 | 75–85', value: '2 | 1 (Σf = 35)', tone: 'emerald' },
    ],
    answerLabel: 'Mean percentage (%)',
    answerPlaceholder: 'Enter mean percentage',
    unitSuffix: '%',
    expectedAnswer: '39.71',
    alternateExpectedAnswers: ['278/7'],
    formulaHeading: 'Mean x̄ = Σfx / Σf',
    solutionWorking: [
      'Midpoints (x) and products (fx):',
      '• 15–25: x = 20, f = 6, fx = 120',
      '• 25–35: x = 30, f = 11, fx = 330',
      '• 35–45: x = 40, f = 7, fx = 280',
      '• 45–55: x = 50, f = 4, fx = 200',
      '• 55–65: x = 60, f = 4, fx = 240',
      '• 65–75: x = 70, f = 2, fx = 140',
      '• 75–85: x = 80, f = 1, fx = 80',
      'Σf = 35, Σfx = 1390 ⇒ Mean = 1390/35 = 278/7 ≈ 39.71%.',
      'Key conclusions:',
      '1. The mean percentage of female teachers across the 35 states is about 39.71%.',
      '2. The highest number of states (11) lie in the 25–35% class.',
      '3. The lowest number of states (1) lies in the 75–85% class.',
      '4. Only 3 states (2 + 1) have 65% or more female teachers.',
      '5. A majority of states (24 out of 35) have less than 45% female teachers.',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: 'Class marks x: 20, 30, 40, 50, 60, 70, 80' },
      { stepNumber: 2, calculation: 'Products fx: 120, 330, 280, 200, 240, 140, 80' },
      { stepNumber: 3, calculation: 'Σf = 35 and Σfx = 1390' },
      { stepNumber: 4, calculation: 'Mean = 1390 / 35 = 278/7 ≈ 39.71%' },
      {
        stepNumber: 5,
        calculation:
          'Conclusions: (1) Mean is 39.71%; (2) Highest states (11) are in 25–35%; (3) Fewest (1) in 75–85%; (4) Only 3 states are at 65%+; (5) 24 of 35 states are below 45%.',
      },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  {
    id: 'cgbse-g10-math-c16-ex2-q2',
    exerciseId: 'cgbse-g10-math-c16-ex2',
    batchNumber: 1,
    questionNumber: 2,
    shortLabel: '2',
    questionType: 'expression',
    questionText:
      'Total ODI wickets taken by bowlers are distributed as follows: 0–50: 4 | 50–100: 5 | 100–150: 16 | 150–200: 12 | 200–250: 3 | 250–300: 2. Find the mode of the data (to 2 decimal places or as an exact fraction).',
    givenItems: [
      { label: '0–50 | 50–100 | 100–150', value: '4 | 5 | 16', tone: 'blue' },
      { label: '150–200 | 200–250 | 250–300', value: '12 | 3 | 2', tone: 'indigo' },
    ],
    answerLabel: 'Mode (wickets)',
    answerPlaceholder: 'Enter mode value',
    unitSuffix: 'wickets',
    expectedAnswer: '136.67',
    alternateExpectedAnswers: ['410/3', '136.66'],
    formulaHeading: 'Mode = l + [(f₁ − f₀) / (2f₁ − f₀ − f₂)] × h',
    solutionWorking: [
      'Maximum frequency is 16, so modal class = 100–150.',
      'l = 100, f₁ = 16, f₀ = 5, f₂ = 12, h = 50.',
      'Mode = 100 + [(16 − 5) / (32 − 5 − 12)] × 50 = 100 + (11/15) × 50 = 100 + 110/3 = 410/3 ≈ 136.67 wickets.',
      'Key conclusions:',
      '1. The modal number of wickets is approximately 136.67 wickets.',
      '2. The largest group of bowlers (16 of 42) took between 100 and 150 wickets.',
      '3. The smallest group (2 bowlers) reached the 250–300 wicket range.',
      '4. Most bowlers (28 of 42) took between 100 and 200 wickets.',
      '5. Only 5 bowlers took 200 or more wickets.',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: 'Highest frequency is 16 ⇒ modal class is 100–150.' },
      { stepNumber: 2, calculation: 'l = 100, f₁ = 16, f₀ = 5, f₂ = 12, h = 50' },
      { stepNumber: 3, calculation: 'Mode = 100 + [(16 − 5) / (2×16 − 5 − 12)] × 50 = 100 + (11/15) × 50' },
      { stepNumber: 4, calculation: 'Mode = 100 + 36.666... = 410/3 ≈ 136.67 wickets' },
      {
        stepNumber: 5,
        calculation:
          'Conclusions: (1) Mode ≈ 136.67 wickets; (2) Most bowlers (16) are in 100–150; (3) Fewest (2) in 250–300; (4) 28 of 42 took 100–200; (5) Only 5 took 200+ wickets.',
      },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  {
    id: 'cgbse-g10-math-c16-ex2-q3',
    exerciseId: 'cgbse-g10-math-c16-ex2',
    batchNumber: 1,
    questionNumber: 3,
    shortLabel: '3',
    questionType: 'expression',
    questionText:
      'The literacy rate (%) of 35 cities is distributed as follows: 45–55: 3 | 55–65: 10 | 65–75: 11 | 75–85: 8 | 85–95: 3. Find the mean literacy rate (to 2 decimal places or as an exact fraction).',
    givenItems: [
      { label: '45–55 | 55–65 | 65–75', value: '3 | 10 | 11', tone: 'blue' },
      { label: '75–85 | 85–95', value: '8 | 3 (Σf = 35)', tone: 'indigo' },
    ],
    answerLabel: 'Mean literacy rate (%)',
    answerPlaceholder: 'Enter mean literacy rate',
    unitSuffix: '%',
    expectedAnswer: '69.43',
    alternateExpectedAnswers: ['486/7', '69.42'],
    formulaHeading: 'Mean x̄ = Σfx / Σf',
    solutionWorking: [
      'Midpoints (x) and products (fx):',
      '• 45–55: x = 50, f = 3, fx = 150',
      '• 55–65: x = 60, f = 10, fx = 600',
      '• 65–75: x = 70, f = 11, fx = 770',
      '• 75–85: x = 80, f = 8, fx = 640',
      '• 85–95: x = 90, f = 3, fx = 270',
      'Σf = 35, Σfx = 2430 ⇒ Mean = 2430/35 = 486/7 ≈ 69.43%.',
      'Key conclusions:',
      '1. The mean literacy rate of the 35 cities is about 69.43%.',
      '2. The maximum number of cities (11) fall in the 65–75% class.',
      '3. Only 3 cities each fall in the lowest (45–55%) and highest (85–95%) literacy rate classes.',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: 'Class marks x: 50, 60, 70, 80, 90' },
      { stepNumber: 2, calculation: 'Products fx: 150, 600, 770, 640, 270' },
      { stepNumber: 3, calculation: 'Σf = 35 and Σfx = 2430' },
      { stepNumber: 4, calculation: 'Mean = 2430 / 35 = 486/7 ≈ 69.43%' },
      {
        stepNumber: 5,
        calculation:
          'Conclusions: (1) Mean literacy rate ≈ 69.43%; (2) Highest number of cities (11) are in 65–75%; (3) Only 3 cities lie in 45–55% and 3 in 85–95%.',
      },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  {
    id: 'cgbse-g10-math-c16-ex2-q4',
    exerciseId: 'cgbse-g10-math-c16-ex2',
    batchNumber: 1,
    questionNumber: 4,
    shortLabel: '4',
    questionType: 'expression',
    questionText:
      'The ages (in years) of patients admitted to a hospital during a year are: 5–15: 6 | 15–25: 11 | 25–35: 21 | 35–45: 23 | 45–55: 14 | 55–65: 5. Find the mean age of the patients.',
    givenItems: [
      { label: '5–15 | 15–25 | 25–35', value: '6 | 11 | 21', tone: 'blue' },
      { label: '35–45 | 45–55 | 55–65', value: '23 | 14 | 5 (Σf = 80)', tone: 'indigo' },
    ],
    answerLabel: 'Mean age (years)',
    answerPlaceholder: 'Enter mean age',
    unitSuffix: 'years',
    expectedAnswer: '35.375',
    alternateExpectedAnswers: ['35.38', '283/8', '35.37'],
    formulaHeading: 'Mean x̄ = Σfx / Σf',
    solutionWorking: [
      'Midpoints (x) and products (fx):',
      '• 5–15: x = 10, f = 6, fx = 60',
      '• 15–25: x = 20, f = 11, fx = 220',
      '• 25–35: x = 30, f = 21, fx = 630',
      '• 35–45: x = 40, f = 23, fx = 920',
      '• 45–55: x = 50, f = 14, fx = 700',
      '• 55–65: x = 60, f = 5, fx = 300',
      'Σf = 80, Σfx = 2830 ⇒ Mean = 2830/80 = 283/8 = 35.375 ≈ 35.38 years.',
      'Key conclusions:',
      '1. The mean age of patients admitted during the year is 35.375 years (≈ 35.38 years).',
      '2. The highest number of patients (23) belong to the 35–45 years age group.',
      '3. The fewest patients (5) belong to the 55–65 years age group.',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: 'Class marks x: 10, 20, 30, 40, 50, 60' },
      { stepNumber: 2, calculation: 'Products fx: 60, 220, 630, 920, 700, 300' },
      { stepNumber: 3, calculation: 'Σf = 80 and Σfx = 2830' },
      { stepNumber: 4, calculation: 'Mean = 2830 / 80 = 283/8 = 35.375 ≈ 35.38 years' },
      {
        stepNumber: 5,
        calculation:
          'Conclusions: (1) Mean age is 35.375 ≈ 35.38 years; (2) Most patients (23) are aged 35–45; (3) Fewest patients (5) are aged 55–65.',
      },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  {
    id: 'cgbse-g10-math-c16-ex2-q5',
    exerciseId: 'cgbse-g10-math-c16-ex2',
    batchNumber: 1,
    questionNumber: 5,
    shortLabel: '5',
    questionType: 'expression',
    questionText:
      'The exam marks obtained by 84 students are distributed as follows: 0–10: 1 | 10–20: 12 | 20–30: 24 | 30–40: 32 | 40–50: 10 | 50–60: 5. Find the median marks.',
    givenItems: [
      { label: '0–10 | 10–20 | 20–30', value: '1 | 12 | 24', tone: 'blue' },
      { label: '30–40 | 40–50 | 50–60', value: '32 | 10 | 5 (n = 84)', tone: 'indigo' },
    ],
    answerLabel: 'Median marks',
    answerPlaceholder: 'Enter median marks',
    unitSuffix: 'marks',
    expectedAnswer: '31.56',
    alternateExpectedAnswers: ['31.5625', '505/16'],
    formulaHeading: 'Median = l + [(n/2 − cf) / f] × h',
    solutionWorking: [
      'Cumulative frequencies (cf):',
      '• 0–10: f = 1, cf = 1',
      '• 10–20: f = 12, cf = 13',
      '• 20–30: f = 24, cf = 37',
      '• 30–40: f = 32, cf = 69 (median class, since n/2 = 42 lies here)',
      '• 40–50: f = 10, cf = 79',
      '• 50–60: f = 5, cf = 84',
      'l = 30, cf = 37, f = 32, h = 10 ⇒ Median = 30 + ((42 − 37)/32) × 10 = 30 + (5/32) × 10 = 505/16 = 31.5625 ≈ 31.56 marks.',
      'Key conclusions:',
      '1. The median mark is 31.56 marks, meaning half the students scored at or below 31.56 and half scored above.',
      '2. The largest group of students (32 of 84) scored between 30 and 40 marks.',
      '3. Only 1 student scored below 10 marks, and 5 students scored between 50 and 60 marks.',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: 'Cumulative frequencies cf: 1, 13, 37, 69, 79, 84' },
      { stepNumber: 2, calculation: 'n = 84 ⇒ n/2 = 42, so the median class is 30–40.' },
      { stepNumber: 3, calculation: 'l = 30, cf = 37, f = 32, h = 10' },
      { stepNumber: 4, calculation: 'Median = 30 + (5/32) × 10 = 505/16 = 31.5625 ≈ 31.56 marks' },
      {
        stepNumber: 5,
        calculation:
          'Conclusions: (1) Median is 31.56 marks (50% above, 50% below); (2) Most students (32) scored 30–40; (3) Only 1 scored 0–10 and 5 scored 50–60.',
      },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
];
