/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {
  InteractiveExerciseQuestion,
  PolynomialExerciseInfo,
} from './cgbseClass10MathPolynomialsData';

export const RATIO_PROP_CHAPTER_ID = 'cgbse-g10-math-c5';

export const RATIO_PROP_STORAGE_KEY_PREFIX =
  'nieve_cgbse_g10_math_ratio_prop_questions_';

export const RATIO_PROP_EXERCISES: PolynomialExerciseInfo[] = [
  {
    id: 'cgbse-g10-math-c5-ex1',
    exerciseNumber: 1,
    title: 'Exercise 1: Ratios, Rates & Work Efficiency',
    description:
      'Comparing scoring rates, race speeds, fresh-to-salt water ratios, and work efficiency problems.',
  },
  {
    id: 'cgbse-g10-math-c5-ex2',
    exerciseNumber: 2,
    title: 'Exercise 2: Ratios, Shares & Mixtures',
    description:
      'Dividing quantities in continued/compound ratios, coin denominations, and mixture problems.',
  },
  {
    id: 'cgbse-g10-math-c5-ex3',
    exerciseNumber: 3,
    title: 'Exercise 3: Proportion, Direct & Inverse Variation',
    description:
      'Fourth, third, and mean proportionals, continued proportion proofs, and direct/inverse variation.',
  },
];

/**
 * Verified CGBSE Class 10 Mathematics Chapter 5 Exercise 1 Questions (6 Qs)
 * Topic: Ratios, Rates & Work Efficiency
 */
export const VERIFIED_RATIO_PROP_EX1_QUESTIONS: InteractiveExerciseQuestion[] = [
  // Q1
  {
    id: 'cgbse-g10-math-c5-ex1-q1',
    exerciseId: 'cgbse-g10-math-c5-ex1',
    batchNumber: 1,
    questionNumber: 1,
    shortLabel: '1',
    questionType: 'mcq',
    questionText:
      'In a cricket match, Dhirendra scores 19 runs in 25 balls, Mahendra scores 14 runs in 20 balls, and Ravindra scores 9 runs in 15 balls. Who has the highest scoring rate?',
    options: [
      { id: 'opt-a', label: 'A', text: 'Dhirendra (76%)' },
      { id: 'opt-b', label: 'B', text: 'Mahendra (70%)' },
      { id: 'opt-c', label: 'C', text: 'Ravindra (60%)' },
      { id: 'opt-d', label: 'D', text: 'Dhirendra and Mahendra tie' },
    ],
    correctOptionId: 'opt-a',
    explanation:
      'Comparing runs per ball as percentages: Dhirendra = 19/25 = 76%, Mahendra = 14/20 = 70%, and Ravindra = 9/15 = 60%. Dhirendra has the highest scoring rate.',
    steps: [
      { stepNumber: 1, calculation: 'Dhirendra: (19 / 25) × 100% = 76%' },
      { stepNumber: 2, calculation: 'Mahendra: (14 / 20) × 100% = 70%' },
      { stepNumber: 3, calculation: 'Ravindra: (9 / 15) × 100% = 60%' },
      { stepNumber: 4, calculation: '76% > 70% > 60% ⇒ Dhirendra has the highest scoring rate' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q2
  {
    id: 'cgbse-g10-math-c5-ex1-q2',
    exerciseId: 'cgbse-g10-math-c5-ex1',
    batchNumber: 1,
    questionNumber: 2,
    shortLabel: '2',
    questionType: 'expression',
    questionText:
      "In a 100 m race, Ram runs at 12 km/h and beats Shyam by 5 m. Find Shyam's speed in km/h.",
    givenItems: [
      { label: 'Race distance', value: '100 m', tone: 'blue' },
      { label: "Ram's speed", value: '12 km/h', tone: 'indigo' },
      { label: 'Lead margin', value: '5 m', tone: 'amber' },
    ],
    answerLabel: "Shyam's Speed (km/h)",
    answerPlaceholder: 'Enter speed in km/h',
    expectedAnswer: '11.4',
    unitSuffix: 'km/h',
    formulaHeading: 'Equal Time ⇒ Speed Ratio = Distance Ratio',
    solutionWorking: [
      'When Ram covers 100 m, Shyam covers 100 - 5 = 95 m.',
      "Shyam's speed / 12 = 95 / 100",
      "Shyam's speed = 12 × (95 / 100) = 1140 / 100 = 57/5 = 11.4 km/h",
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: 'Distance covered by Shyam = 100 - 5 = 95 m' },
      { stepNumber: 2, calculation: 'In equal time, speed ∝ distance ⇒ v₂ / 12 = 95 / 100' },
      { stepNumber: 3, calculation: 'v₂ = 12 × 95 / 100 = 57/5 = 11.4 km/h' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q3
  {
    id: 'cgbse-g10-math-c5-ex1-q3',
    exerciseId: 'cgbse-g10-math-c5-ex1',
    batchNumber: 1,
    questionNumber: 3,
    shortLabel: '3',
    questionType: 'mcq',
    questionText:
      'Earth has about 38,214 million cu. km of salt water and 1,386 million cu. km of fresh water. Find the ratio of fresh water to salt water, and the percentages of fresh and salt water.',
    options: [
      {
        id: 'opt-a',
        label: 'A',
        text: 'Ratio 7 : 193; Fresh water 3.5%; Salt water 96.5%',
      },
      {
        id: 'opt-b',
        label: 'B',
        text: 'Ratio 7 : 200; Fresh water 3.5%; Salt water 96.5%',
      },
      {
        id: 'opt-c',
        label: 'C',
        text: 'Ratio 193 : 7; Fresh water 96.5%; Salt water 3.5%',
      },
      {
        id: 'opt-d',
        label: 'D',
        text: 'Ratio 7 : 193; Fresh water 4%; Salt water 96%',
      },
    ],
    correctOptionId: 'opt-a',
    explanation:
      'Total water = 1,386 + 38,214 = 39,600 million cu. km. Dividing both terms by 198 gives fresh : salt = 7 : 193. Fresh water % = (7/200) × 100% = 3.5% and salt water % = 96.5%.',
    steps: [
      { stepNumber: 1, calculation: 'Total water = 1,386 + 38,214 = 39,600 million cu. km' },
      { stepNumber: 2, calculation: 'Ratio = 1,386 : 38,214 = (1,386 ÷ 198) : (38,214 ÷ 198) = 7 : 193' },
      { stepNumber: 3, calculation: 'Fresh water % = (1,386 / 39,600) × 100% = (7 / 200) × 100% = 3.5%' },
      { stepNumber: 4, calculation: 'Salt water % = 100% - 3.5% = 96.5%' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q4
  {
    id: 'cgbse-g10-math-c5-ex1-q4',
    exerciseId: 'cgbse-g10-math-c5-ex1',
    batchNumber: 1,
    questionNumber: 4,
    shortLabel: '4',
    questionType: 'expression',
    questionText:
      'Gayatri harvests a paddy field in 12 days and Mahesh in 9 days. In how many days can both harvest it together?',
    givenItems: [
      { label: 'Gayatri alone', value: '12 days', tone: 'blue' },
      { label: 'Mahesh alone', value: '9 days', tone: 'indigo' },
    ],
    answerLabel: 'Days Together',
    answerPlaceholder: 'Enter number of days',
    expectedAnswer: '36/7',
    unitSuffix: 'days',
    formulaHeading: 'Combined Rate = 1/t₁ + 1/t₂',
    solutionWorking: [
      "Gayatri's 1-day work = 1/12",
      "Mahesh's 1-day work = 1/9",
      'Combined 1-day work = 1/12 + 1/9 = (3 + 4)/36 = 7/36',
      'Time taken together = 36/7 = 5 1/7 days',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: 'Combined 1-day work = 1/12 + 1/9 = 7/36' },
      { stepNumber: 2, calculation: 'Total time together = 36/7 days = 5 1/7 days' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q5
  {
    id: 'cgbse-g10-math-c5-ex1-q5',
    exerciseId: 'cgbse-g10-math-c5-ex1',
    batchNumber: 1,
    questionNumber: 5,
    shortLabel: '5',
    questionType: 'expression',
    questionText:
      "Arun and Ashwani can finish a work in 20 days and 25 days respectively. By what percent is Arun's working efficiency greater than Ashwani's?",
    givenItems: [
      { label: 'Arun alone', value: '20 days', tone: 'blue' },
      { label: 'Ashwani alone', value: '25 days', tone: 'indigo' },
    ],
    answerLabel: 'Efficiency Increase (%)',
    answerPlaceholder: 'Enter percentage',
    expectedAnswer: '25',
    unitSuffix: '%',
    formulaHeading: 'Percentage Increase = ((E₁ - E₂) / E₂) × 100%',
    solutionWorking: [
      "Arun's 1-day efficiency = 1/20",
      "Ashwani's 1-day efficiency = 1/25",
      'Difference = 1/20 - 1/25 = (5 - 4)/100 = 1/100',
      'Percent greater = ((1/100) / (1/25)) × 100% = (25/100) × 100% = 25%',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: 'Arun = 1/20 work/day, Ashwani = 1/25 work/day' },
      { stepNumber: 2, calculation: 'Difference = 1/20 - 1/25 = 1/100' },
      { stepNumber: 3, calculation: '((1/20 - 1/25) / (1/25)) × 100% = (1/100) × 25 × 100% = 25%' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q6
  {
    id: 'cgbse-g10-math-c5-ex1-q6',
    exerciseId: 'cgbse-g10-math-c5-ex1',
    batchNumber: 1,
    questionNumber: 6,
    shortLabel: '6',
    questionType: 'expression',
    questionText:
      'Sanjay and Shiva together finish a work in 16 days. Sanjay alone takes 24 days. How many days will Shiva alone take?',
    givenItems: [
      { label: 'Together', value: '16 days', tone: 'blue' },
      { label: 'Sanjay alone', value: '24 days', tone: 'indigo' },
    ],
    answerLabel: 'Days for Shiva Alone',
    answerPlaceholder: 'Enter number of days',
    expectedAnswer: '48',
    unitSuffix: 'days',
    formulaHeading: "Shiva's Rate = Combined Rate - Sanjay's Rate",
    solutionWorking: [
      'Combined 1-day work = 1/16',
      "Sanjay's 1-day work = 1/24",
      "Shiva's 1-day work = 1/16 - 1/24 = (3 - 2)/48 = 1/48",
      'Shiva alone takes 48 days.',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: "Shiva's 1-day work = 1/16 - 1/24 = 1/48" },
      { stepNumber: 2, calculation: 'Therefore, Shiva alone takes 48 days' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
];

/**
 * Verified CGBSE Class 10 Mathematics Chapter 5 Exercise 2 Questions (5 Qs)
 * Topic: Ratios, Shares & Mixtures
 */
export const VERIFIED_RATIO_PROP_EX2_QUESTIONS: InteractiveExerciseQuestion[] = [
  // Q1
  {
    id: 'cgbse-g10-math-c5-ex2-q1',
    exerciseId: 'cgbse-g10-math-c5-ex2',
    batchNumber: 1,
    questionNumber: 1,
    shortLabel: '1',
    questionType: 'mcq',
    questionText:
      "Three players A, B, and C score runs in the ratio A : B = B : C = 1 : 2. If their total runs are 364, find each player's runs.",
    options: [
      { id: 'opt-a', label: 'A', text: 'A = 52, B = 104, C = 208' },
      { id: 'opt-b', label: 'B', text: 'A = 60, B = 120, C = 184' },
      { id: 'opt-c', label: 'C', text: 'A = 48, B = 96, C = 220' },
      { id: 'opt-d', label: 'D', text: 'A = 91, B = 91, C = 182' },
    ],
    correctOptionId: 'opt-a',
    explanation:
      'Since A : B = 1 : 2 and B : C = 1 : 2 = 2 : 4, the combined ratio is A : B : C = 1 : 2 : 4 (sum = 7 parts). Each part is 364 ÷ 7 = 52 runs.',
    steps: [
      { stepNumber: 1, calculation: 'A : B = 1 : 2 and B : C = 2 : 4 ⇒ A : B : C = 1 : 2 : 4' },
      { stepNumber: 2, calculation: 'Sum of parts = 1 + 2 + 4 = 7' },
      { stepNumber: 3, calculation: '1 part = 364 / 7 = 52' },
      { stepNumber: 4, calculation: 'A = 52, B = 2 × 52 = 104, C = 4 × 52 = 208' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q2
  {
    id: 'cgbse-g10-math-c5-ex2-q2',
    exerciseId: 'cgbse-g10-math-c5-ex2',
    batchNumber: 1,
    questionNumber: 2,
    shortLabel: '2',
    questionType: 'mcq',
    questionText:
      'Salaries of A, B, and C are in the ratio 2 : 3 : 5. If increased by 15%, 10%, and 20% respectively, find the new ratio.',
    options: [
      { id: 'opt-a', label: 'A', text: '23 : 33 : 60' },
      { id: 'opt-b', label: 'B', text: '23 : 30 : 60' },
      { id: 'opt-c', label: 'C', text: '17 : 13 : 25' },
      { id: 'opt-d', label: 'D', text: '25 : 35 : 65' },
    ],
    correctOptionId: 'opt-a',
    explanation:
      'Let original salaries be 2x, 3x, 5x. After increases: 2x(1.15) = 2.3x, 3x(1.10) = 3.3x, 5x(1.20) = 6.0x. Multiplying by 10 gives 23 : 33 : 60.',
    steps: [
      { stepNumber: 1, calculation: 'New A = 2 × 115/100 = 230/100' },
      { stepNumber: 2, calculation: 'New B = 3 × 110/100 = 330/100' },
      { stepNumber: 3, calculation: 'New C = 5 × 120/100 = 600/100' },
      { stepNumber: 4, calculation: 'New ratio = 230 : 330 : 600 = 23 : 33 : 60' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q3
  {
    id: 'cgbse-g10-math-c5-ex2-q3',
    exerciseId: 'cgbse-g10-math-c5-ex2',
    batchNumber: 1,
    questionNumber: 3,
    shortLabel: '3',
    questionType: 'mcq',
    questionText:
      "Partners A, B, and C share a profit of ₹70,000 with A : B = 4 : 2 and B : C = 10 : 5. Find each share and how many times C's share A gets.",
    options: [
      {
        id: 'opt-a',
        label: 'A',
        text: "A = ₹40,000, B = ₹20,000, C = ₹10,000; A gets 4 times C's share",
      },
      {
        id: 'opt-b',
        label: 'B',
        text: "A = ₹35,000, B = ₹20,000, C = ₹15,000; A gets 2 times C's share",
      },
      {
        id: 'opt-c',
        label: 'C',
        text: "A = ₹40,000, B = ₹20,000, C = ₹10,000; A gets 2 times C's share",
      },
      {
        id: 'opt-d',
        label: 'D',
        text: "A = ₹30,000, B = ₹25,000, C = ₹15,000; A gets 2 times C's share",
      },
    ],
    correctOptionId: 'opt-a',
    explanation:
      'Simplifying gives A : B = 2 : 1 = 4 : 2 and B : C = 2 : 1, so A : B : C = 4 : 2 : 1 (sum = 7 parts). Each part is ₹10,000, so A = ₹40,000, B = ₹20,000, C = ₹10,000, and A gets 4 times C.',
    steps: [
      { stepNumber: 1, calculation: 'A : B = 4 : 2 = 2 : 1 and B : C = 10 : 5 = 2 : 1' },
      { stepNumber: 2, calculation: 'Combined ratio A : B : C = 4 : 2 : 1 (sum = 7 parts)' },
      { stepNumber: 3, calculation: '1 part = ₹70,000 / 7 = ₹10,000' },
      { stepNumber: 4, calculation: "Shares: A = ₹40,000, B = ₹20,000, C = ₹10,000; A/C = 4 times" },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q4
  {
    id: 'cgbse-g10-math-c5-ex2-q4',
    exerciseId: 'cgbse-g10-math-c5-ex2',
    batchNumber: 1,
    questionNumber: 4,
    shortLabel: '4',
    questionType: 'mcq',
    questionText:
      'A bag has ₹1, ₹2, and ₹5 coins in the ratio 1 : 2 : 5, totaling ₹1,590. Find the number of coins of each denomination.',
    options: [
      { id: 'opt-a', label: 'A', text: '₹1 coins: 53, ₹2 coins: 106, ₹5 coins: 265' },
      { id: 'opt-b', label: 'B', text: '₹1 coins: 50, ₹2 coins: 100, ₹5 coins: 250' },
      { id: 'opt-c', label: 'C', text: '₹1 coins: 53, ₹2 coins: 265, ₹5 coins: 106' },
      { id: 'opt-d', label: 'D', text: '₹1 coins: 60, ₹2 coins: 120, ₹5 coins: 300' },
    ],
    correctOptionId: 'opt-a',
    explanation:
      'Let the coin counts be x, 2x, and 5x. Total value = 1(x) + 2(2x) + 5(5x) = 30x = 1,590 ⇒ x = 53.',
    steps: [
      { stepNumber: 1, calculation: 'Let coins be x (₹1), 2x (₹2), and 5x (₹5)' },
      { stepNumber: 2, calculation: 'Total value = 1x + 4x + 25x = 30x = 1,590' },
      { stepNumber: 3, calculation: 'x = 1,590 / 30 = 53' },
      { stepNumber: 4, calculation: '₹1: 53 coins, ₹2: 106 coins, ₹5: 265 coins' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q5
  {
    id: 'cgbse-g10-math-c5-ex2-q5',
    exerciseId: 'cgbse-g10-math-c5-ex2',
    batchNumber: 1,
    questionNumber: 5,
    shortLabel: '5',
    questionType: 'expression',
    questionText:
      'A 100-litre mixture of milk and water contains 10% water. How many litres of pure milk must be added so the new mixture has only 5% water?',
    givenItems: [
      { label: 'Initial volume', value: '100 litres', tone: 'blue' },
      { label: 'Initial water %', value: '10%', tone: 'indigo' },
      { label: 'Target water %', value: '5%', tone: 'amber' },
    ],
    answerLabel: 'Pure Milk to Add (litres)',
    answerPlaceholder: 'Enter litres of milk',
    expectedAnswer: '100',
    unitSuffix: 'litres',
    formulaHeading: 'Water Quantity Remains Constant',
    solutionWorking: [
      'Water in 100 L mixture = 10% of 100 = 10 L',
      'Let x L of pure milk be added. New volume = 100 + x.',
      'Water is 5% of new mixture: 10 / (100 + x) = 5 / 100 = 1 / 20',
      '100 + x = 200 ⇒ x = 100 litres',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: 'Initial water = 10 L, milk = 90 L' },
      { stepNumber: 2, calculation: 'After adding x L milk: 10 / (100 + x) = 5 / 100' },
      { stepNumber: 3, calculation: '100 + x = 200 ⇒ x = 100 litres' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
];

/**
 * Verified CGBSE Class 10 Mathematics Chapter 5 Exercise 3 Questions (19 Qs)
 * Topic: Proportion, Direct & Inverse Variation
 * Note: Q5 is implemented as an MCQ checking the key substitution step with the
 *       full textbook proof in explanation/steps, preserving Pass 1–4 UI shells.
 */
export const VERIFIED_RATIO_PROP_EX3_QUESTIONS: InteractiveExerciseQuestion[] = [
  // Q1
  {
    id: 'cgbse-g10-math-c5-ex3-q1',
    exerciseId: 'cgbse-g10-math-c5-ex3',
    batchNumber: 1,
    questionNumber: 1,
    shortLabel: '1',
    questionType: 'expression',
    questionText:
      'If 29 books cost ₹783, how many books can be bought for ₹2,214?',
    givenItems: [
      { label: '29 books cost', value: '₹783', tone: 'blue' },
      { label: 'Available amount', value: '₹2,214', tone: 'indigo' },
    ],
    answerLabel: 'Number of Books',
    answerPlaceholder: 'Enter number of books',
    expectedAnswer: '82',
    unitSuffix: 'books',
    formulaHeading: 'Direct Proportion: 29 / 783 = x / 2214',
    solutionWorking: [
      'Cost of 1 book = ₹783 / 29 = ₹27',
      'Number of books for ₹2,214 = 2,214 / 27 = 82 books',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: 'Cost per book = 783 / 29 = ₹27' },
      { stepNumber: 2, calculation: 'Books bought = 2,214 / 27 = 82 books' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q2
  {
    id: 'cgbse-g10-math-c5-ex3-q2',
    exerciseId: 'cgbse-g10-math-c5-ex3',
    batchNumber: 1,
    questionNumber: 2,
    shortLabel: '2',
    questionType: 'expression',
    questionText: 'If 14 : 35 :: 16 : x, find the value of x.',
    givenItems: [{ label: 'Proportion', value: '14 : 35 :: 16 : x', tone: 'blue' }],
    answerLabel: 'Value of x',
    answerPlaceholder: 'Enter value of x',
    expectedAnswer: '40',
    formulaHeading: 'Product of Extremes = Product of Means',
    solutionWorking: ['14 × x = 35 × 16', 'x = (35 × 16) / 14 = (5 × 16) / 2 = 40'].join('\n'),
    steps: [
      { stepNumber: 1, calculation: '14x = 35 × 16' },
      { stepNumber: 2, calculation: 'x = 560 / 14 = 40' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q3
  {
    id: 'cgbse-g10-math-c5-ex3-q3',
    exerciseId: 'cgbse-g10-math-c5-ex3',
    batchNumber: 1,
    questionNumber: 3,
    shortLabel: '3',
    questionType: 'expression',
    questionText: 'Find the fourth proportional to 2xy, x², and y².',
    givenItems: [
      { label: 'Terms', value: '2xy, x², y²', tone: 'blue' },
    ],
    answerLabel: 'Fourth Proportional',
    answerPlaceholder: 'Enter algebraic expression',
    expectedAnswer: 'xy/2',
    formulaHeading: '2xy : x² :: y² : k',
    solutionWorking: [
      '2xy × k = x² × y²',
      'k = (x²y²) / (2xy) = xy / 2',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: '2xy · k = x² · y²' },
      { stepNumber: 2, calculation: 'k = x²y² / (2xy) = xy/2' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q4
  {
    id: 'cgbse-g10-math-c5-ex3-q4',
    exerciseId: 'cgbse-g10-math-c5-ex3',
    batchNumber: 1,
    questionNumber: 4,
    shortLabel: '4',
    questionType: 'expression',
    questionText:
      'What number must be added to each of 10, 18, 22, and 38 so that the resulting numbers are proportional?',
    givenItems: [{ label: 'Numbers', value: '10, 18, 22, 38', tone: 'blue' }],
    answerLabel: 'Number to Add',
    answerPlaceholder: 'Enter number',
    expectedAnswer: '2',
    formulaHeading: '(10 + x) : (18 + x) :: (22 + x) : (38 + x)',
    solutionWorking: [
      '(10 + x)(38 + x) = (18 + x)(22 + x)',
      '380 + 48x + x² = 396 + 40x + x²',
      '8x = 16 ⇒ x = 2',
      'Check: 12 : 20 :: 24 : 40 (both simplify to 3 : 5).',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: '(10 + x)(38 + x) = (18 + x)(22 + x)' },
      { stepNumber: 2, calculation: '380 + 48x = 396 + 40x ⇒ 8x = 16' },
      { stepNumber: 3, calculation: 'x = 2 (check: 12 : 20 = 24 : 40 = 3 : 5)' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q5 (Proof note via MCQ matching Pass 1–4 UI shell)
  {
    id: 'cgbse-g10-math-c5-ex3-q5',
    exerciseId: 'cgbse-g10-math-c5-ex3',
    batchNumber: 2,
    questionNumber: 5,
    shortLabel: '5',
    questionType: 'mcq',
    questionText:
      'Proof: If b is the mean proportional between a and c, show that (a² + b²)/(ab) = (a + c)/b. Which key substitution completes the proof from the LHS?',
    options: [
      {
        id: 'opt-a',
        label: 'A',
        text: 'Substitute b² = ac to get (a² + ac)/(ab) = a(a + c)/(ab) = (a + c)/b',
      },
      {
        id: 'opt-b',
        label: 'B',
        text: 'Substitute b = (a + c)/2 to cancel a and c directly',
      },
      {
        id: 'opt-c',
        label: 'C',
        text: 'Substitute a² = bc into the numerator',
      },
      {
        id: 'opt-d',
        label: 'D',
        text: 'Substitute c² = ab into the denominator',
      },
    ],
    correctOptionId: 'opt-a',
    explanation:
      'Since b is the mean proportional between a and c, b² = ac. Substituting b² = ac in the numerator gives (a² + ac)/(ab) = a(a + c)/(ab) = (a + c)/b = RHS.',
    steps: [
      { stepNumber: 1, calculation: 'Given: b is the mean proportional between a and c ⇒ b² = ac' },
      { stepNumber: 2, calculation: 'LHS = (a² + b²) / (ab)' },
      { stepNumber: 3, calculation: 'Substitute b² = ac: LHS = (a² + ac) / (ab)' },
      { stepNumber: 4, calculation: 'Factor out a: a(a + c) / (ab) = (a + c) / b = RHS (proved)' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q6
  {
    id: 'cgbse-g10-math-c5-ex3-q6',
    exerciseId: 'cgbse-g10-math-c5-ex3',
    batchNumber: 2,
    questionNumber: 6,
    shortLabel: '6',
    questionType: 'dual-input',
    questionText:
      'Find the two numbers whose mean proportional is 24 and third proportional is 192.',
    givenItems: [
      { label: 'Mean proportional', value: '24', tone: 'blue' },
      { label: 'Third proportional', value: '192', tone: 'indigo' },
    ],
    unorderedPair: true,
    fieldA: { label: 'First Number', placeholder: 'Enter a number', expected: '12' },
    fieldB: { label: 'Second Number', placeholder: 'Enter a number', expected: '48' },
    formulaHeading: 'ab = 24² and b² / a = 192',
    solutionWorking: [
      'Let the two numbers be a and b.',
      'Mean proportional = 24 ⇒ √(ab) = 24 ⇒ ab = 576 ⇒ a = 576 / b',
      'Third proportional = 192 ⇒ b² / a = 192 ⇒ b² = 192a',
      'Substitute a = 576 / b: b³ = 192 × 576 = 110,592 = 48³ ⇒ b = 48',
      'Then a = 576 / 48 = 12.',
      'Check: √(12 × 48) = √576 = 24 and 48² / 12 = 2,304 / 12 = 192.',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: 'ab = 24² = 576 and b² / a = 192' },
      { stepNumber: 2, calculation: 'b³ = 192 × 576 = 110,592 = 48³ ⇒ b = 48' },
      { stepNumber: 3, calculation: 'a = 576 / 48 = 12 (pair: 12 and 48)' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q7
  {
    id: 'cgbse-g10-math-c5-ex3-q7',
    exerciseId: 'cgbse-g10-math-c5-ex3',
    batchNumber: 2,
    questionNumber: 7,
    shortLabel: '7',
    questionType: 'expression',
    questionText:
      'If (1 + x), (3 + x), and (6 + x) are in continued proportion, find the value of x.',
    givenItems: [{ label: 'Terms', value: '(1 + x), (3 + x), (6 + x)', tone: 'blue' }],
    answerLabel: 'Value of x',
    answerPlaceholder: 'Enter value of x',
    expectedAnswer: '3',
    formulaHeading: '(3 + x)² = (1 + x)(6 + x)',
    solutionWorking: [
      '9 + 6x + x² = 6 + 7x + x²',
      '9 - 6 = 7x - 6x ⇒ x = 3',
      'Check: 4, 6, 9 ⇒ 6² = 4 × 9 = 36.',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: '(3 + x)² = (1 + x)(6 + x)' },
      { stepNumber: 2, calculation: '9 + 6x = 6 + 7x ⇒ x = 3' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q8
  {
    id: 'cgbse-g10-math-c5-ex3-q8',
    exerciseId: 'cgbse-g10-math-c5-ex3',
    batchNumber: 2,
    questionNumber: 8,
    shortLabel: '8',
    questionType: 'expression',
    questionText:
      'Two numbers are in the ratio 3 : 5. If 9 is subtracted from each, the ratio becomes 12 : 23. Find the first number.',
    givenItems: [
      { label: 'Original ratio', value: '3 : 5', tone: 'blue' },
      { label: 'After subtracting 9', value: '12 : 23', tone: 'indigo' },
    ],
    answerLabel: 'First Number',
    answerPlaceholder: 'Enter first number',
    expectedAnswer: '33',
    formulaHeading: '(3k - 9) / (5k - 9) = 12 / 23',
    solutionWorking: [
      '23(3k - 9) = 12(5k - 9)',
      '69k - 207 = 60k - 108',
      '9k = 99 ⇒ k = 11',
      'First number = 3k = 3 × 11 = 33',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: '23(3k - 9) = 12(5k - 9)' },
      { stepNumber: 2, calculation: '69k - 207 = 60k - 108 ⇒ 9k = 99 ⇒ k = 11' },
      { stepNumber: 3, calculation: 'First number = 3 × 11 = 33' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q9
  {
    id: 'cgbse-g10-math-c5-ex3-q9',
    exerciseId: 'cgbse-g10-math-c5-ex3',
    batchNumber: 3,
    questionNumber: 9,
    shortLabel: '9',
    questionType: 'expression',
    questionText:
      '45 labourers working 6 hours/day finish a work in 24 days. How many labourers working 8 hours/day will finish it in 15 days?',
    givenItems: [
      { label: 'Case 1', value: '45 labourers, 6 h/day, 24 days', tone: 'blue' },
      { label: 'Case 2', value: '8 h/day, 15 days', tone: 'indigo' },
    ],
    answerLabel: 'Number of Labourers',
    answerPlaceholder: 'Enter number of labourers',
    expectedAnswer: '54',
    unitSuffix: 'labourers',
    formulaHeading: 'M₁ × H₁ × D₁ = M₂ × H₂ × D₂',
    solutionWorking: ['45 × 6 × 24 = M₂ × 8 × 15', 'M₂ = 6,480 / 120 = 54 labourers'].join('\n'),
    steps: [
      { stepNumber: 1, calculation: 'M₁H₁D₁ = M₂H₂D₂ ⇒ 45 × 6 × 24 = M₂ × 8 × 15' },
      { stepNumber: 2, calculation: 'M₂ = (45 × 6 × 24) / (8 × 15) = 3 × 6 × 3 = 54' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q10
  {
    id: 'cgbse-g10-math-c5-ex3-q10',
    exerciseId: 'cgbse-g10-math-c5-ex3',
    batchNumber: 3,
    questionNumber: 10,
    shortLabel: '10',
    questionType: 'expression',
    questionText:
      '25 persons working 6 hours/day finish a work in 9 days. In how many days will 15 persons working 9 hours/day finish it?',
    givenItems: [
      { label: 'Case 1', value: '25 persons, 6 h/day, 9 days', tone: 'blue' },
      { label: 'Case 2', value: '15 persons, 9 h/day', tone: 'indigo' },
    ],
    answerLabel: 'Number of Days',
    answerPlaceholder: 'Enter number of days',
    expectedAnswer: '10',
    unitSuffix: 'days',
    formulaHeading: 'M₁ × H₁ × D₁ = M₂ × H₂ × D₂',
    solutionWorking: ['25 × 6 × 9 = 15 × 9 × D₂', 'D₂ = (25 × 6) / 15 = 10 days'].join('\n'),
    steps: [
      { stepNumber: 1, calculation: '25 × 6 × 9 = 15 × 9 × D₂' },
      { stepNumber: 2, calculation: 'D₂ = 150 / 15 = 10 days' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q11
  {
    id: 'cgbse-g10-math-c5-ex3-q11',
    exerciseId: 'cgbse-g10-math-c5-ex3',
    batchNumber: 3,
    questionNumber: 11,
    shortLabel: '11',
    questionType: 'expression',
    questionText:
      '30 men working 6 hours/day finish a work in 15 days. How many hours/day must 20 men work to finish it in 15 days?',
    givenItems: [
      { label: 'Case 1', value: '30 men, 6 h/day, 15 days', tone: 'blue' },
      { label: 'Case 2', value: '20 men, 15 days', tone: 'indigo' },
    ],
    answerLabel: 'Hours per Day',
    answerPlaceholder: 'Enter hours per day',
    expectedAnswer: '9',
    unitSuffix: 'hours/day',
    formulaHeading: 'M₁ × H₁ × D₁ = M₂ × H₂ × D₂',
    solutionWorking: ['30 × 6 × 15 = 20 × H₂ × 15', 'H₂ = 180 / 20 = 9 hours/day'].join('\n'),
    steps: [
      { stepNumber: 1, calculation: '30 × 6 × 15 = 20 × H₂ × 15' },
      { stepNumber: 2, calculation: 'H₂ = 180 / 20 = 9 hours/day' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q12
  {
    id: 'cgbse-g10-math-c5-ex3-q12',
    exerciseId: 'cgbse-g10-math-c5-ex3',
    batchNumber: 3,
    questionNumber: 12,
    shortLabel: '12',
    questionType: 'expression',
    questionText:
      'A car travels from Saraipali to Raipur at 75 km/h in 4 hours. If its speed drops by 15 km/h due to traffic, how long will it take?',
    givenItems: [
      { label: 'Normal speed', value: '75 km/h', tone: 'blue' },
      { label: 'Normal time', value: '4 hours', tone: 'indigo' },
      { label: 'Speed drop', value: '15 km/h', tone: 'amber' },
    ],
    answerLabel: 'Time Taken (hours)',
    answerPlaceholder: 'Enter time in hours',
    expectedAnswer: '5',
    unitSuffix: 'hours',
    formulaHeading: 'Inverse Variation: Speed × Time = Distance',
    solutionWorking: [
      'Distance = 75 × 4 = 300 km',
      'New speed = 75 - 15 = 60 km/h',
      'New time = 300 / 60 = 5 hours',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: 'Distance = 75 × 4 = 300 km' },
      { stepNumber: 2, calculation: 'Reduced speed = 75 - 15 = 60 km/h' },
      { stepNumber: 3, calculation: 'Time = 300 / 60 = 5 hours' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q13
  {
    id: 'cgbse-g10-math-c5-ex3-q13',
    exerciseId: 'cgbse-g10-math-c5-ex3',
    batchNumber: 4,
    questionNumber: 13,
    shortLabel: '13',
    questionType: 'expression',
    questionText:
      '10 bulbs burned 4 hours/day for 60 days cost ₹80. How many bulbs burned 3 hours/day for 16 days will cost ₹40?',
    givenItems: [
      { label: 'Case 1', value: '10 bulbs, 4 h/day, 60 days, ₹80', tone: 'blue' },
      { label: 'Case 2', value: '3 h/day, 16 days, ₹40', tone: 'indigo' },
    ],
    answerLabel: 'Number of Bulbs',
    answerPlaceholder: 'Enter number of bulbs',
    expectedAnswer: '25',
    unitSuffix: 'bulbs',
    formulaHeading: '(B₁ × H₁ × D₁) / C₁ = (B₂ × H₂ × D₂) / C₂',
    solutionWorking: [
      '(10 × 4 × 60) / 80 = (B₂ × 3 × 16) / 40',
      '30 = 1.2 × B₂',
      'B₂ = 30 / 1.2 = 25 bulbs',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: '(10 × 4 × 60) / 80 = 2,400 / 80 = 30' },
      { stepNumber: 2, calculation: 'B₂ = (30 × 40) / (3 × 16) = 1,200 / 48 = 25 bulbs' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q14
  {
    id: 'cgbse-g10-math-c5-ex3-q14',
    exerciseId: 'cgbse-g10-math-c5-ex3',
    batchNumber: 4,
    questionNumber: 14,
    shortLabel: '14',
    questionType: 'expression',
    questionText:
      '48 labourers working 8 hours/day finish a work in 25 days. In how many days will 30 men working 10 hours/day finish double the work?',
    givenItems: [
      { label: 'Case 1', value: '48 labourers, 8 h/day, 25 days, 1 work', tone: 'blue' },
      { label: 'Case 2', value: '30 men, 10 h/day, 2 works', tone: 'indigo' },
    ],
    answerLabel: 'Number of Days',
    answerPlaceholder: 'Enter number of days',
    expectedAnswer: '64',
    unitSuffix: 'days',
    formulaHeading: '(M₁ × H₁ × D₁) / W₁ = (M₂ × H₂ × D₂) / W₂',
    solutionWorking: [
      '(48 × 8 × 25) / 1 = (30 × 10 × D₂) / 2',
      '9,600 = 150 × D₂',
      'D₂ = 9,600 / 150 = 64 days',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: '(48 × 8 × 25) / 1 = (30 × 10 × D₂) / 2' },
      { stepNumber: 2, calculation: 'D₂ = (9,600 × 2) / 300 = 64 days' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q15
  {
    id: 'cgbse-g10-math-c5-ex3-q15',
    exerciseId: 'cgbse-g10-math-c5-ex3',
    batchNumber: 4,
    questionNumber: 15,
    shortLabel: '15',
    questionType: 'expression',
    questionText:
      'A and B finish a work in 24 days, B and C in 18 days, and A and C in 12 days. In how many days can A alone finish it?',
    givenItems: [
      { label: 'A + B', value: '24 days', tone: 'blue' },
      { label: 'B + C', value: '18 days', tone: 'indigo' },
      { label: 'A + C', value: '12 days', tone: 'amber' },
    ],
    answerLabel: 'Days for A Alone',
    answerPlaceholder: 'Enter number of days',
    expectedAnswer: '144/5',
    unitSuffix: 'days',
    formulaHeading: '1/A = (1/A + 1/B + 1/C) - (1/B + 1/C)',
    solutionWorking: [
      '2(1/A + 1/B + 1/C) = 1/24 + 1/18 + 1/12 = (3 + 4 + 6)/72 = 13/72',
      '1/A + 1/B + 1/C = 13/144',
      '1/A = 13/144 - 1/18 = (13 - 8)/144 = 5/144',
      'A alone takes 144/5 = 28.8 = 28 4/5 days',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: '2(1/A + 1/B + 1/C) = 1/24 + 1/18 + 1/12 = 13/72' },
      { stepNumber: 2, calculation: '1/A + 1/B + 1/C = 13/144' },
      { stepNumber: 3, calculation: '1/A = 13/144 - 1/18 = 5/144' },
      { stepNumber: 4, calculation: 'Time for A alone = 144/5 = 28.8 = 28 4/5 days' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q16
  {
    id: 'cgbse-g10-math-c5-ex3-q16',
    exerciseId: 'cgbse-g10-math-c5-ex3',
    batchNumber: 5,
    questionNumber: 16,
    shortLabel: '16',
    questionType: 'expression',
    questionText:
      '15 persons complete a work in 16 days. How many persons can complete one-fourth of the work in 15 days?',
    givenItems: [
      { label: 'Case 1', value: '15 persons, 16 days, 1 work', tone: 'blue' },
      { label: 'Case 2', value: '15 days, 1/4 work', tone: 'indigo' },
    ],
    answerLabel: 'Number of Persons',
    answerPlaceholder: 'Enter number of persons',
    expectedAnswer: '4',
    unitSuffix: 'persons',
    formulaHeading: '(M₁ × D₁) / W₁ = (M₂ × D₂) / W₂',
    solutionWorking: [
      '(15 × 16) / 1 = (M₂ × 15) / (1/4)',
      '240 = 60 × M₂ ⇒ M₂ = 4 persons',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: 'Full work in 15 days requires 16 persons' },
      { stepNumber: 2, calculation: 'One-fourth work in 15 days requires 16 × (1/4) = 4 persons' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q17
  {
    id: 'cgbse-g10-math-c5-ex3-q17',
    exerciseId: 'cgbse-g10-math-c5-ex3',
    batchNumber: 5,
    questionNumber: 17,
    shortLabel: '17',
    questionType: 'expression',
    questionText:
      'A camp has food for 120 soldiers for 60 days. After 40 days, 40 soldiers leave. How many days will the remaining food last for the remaining soldiers?',
    givenItems: [
      { label: 'Initial camp', value: '120 soldiers, 60 days', tone: 'blue' },
      { label: 'After 40 days', value: '40 soldiers leave', tone: 'indigo' },
    ],
    answerLabel: 'Days Remaining Food Lasts',
    answerPlaceholder: 'Enter number of days',
    expectedAnswer: '30',
    unitSuffix: 'days',
    formulaHeading: 'Remaining Provisions: M₁ × D₁ = M₂ × D₂',
    solutionWorking: [
      'After 40 days, remaining food lasts 120 soldiers for 60 - 40 = 20 days.',
      'Remaining soldiers = 120 - 40 = 80.',
      '120 × 20 = 80 × D₂ ⇒ D₂ = 2,400 / 80 = 30 days',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: 'Remaining food = 120 × (60 - 40) = 120 × 20 soldier-days' },
      { stepNumber: 2, calculation: 'Remaining soldiers = 120 - 40 = 80' },
      { stepNumber: 3, calculation: 'Days = 2,400 / 80 = 30 days' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q18
  {
    id: 'cgbse-g10-math-c5-ex3-q18',
    exerciseId: 'cgbse-g10-math-c5-ex3',
    batchNumber: 5,
    questionNumber: 18,
    shortLabel: '18',
    questionType: 'expression',
    questionText:
      'If 11 spiders weave 11 webs in 11 days, in how many days will 1 spider weave 1 web?',
    givenItems: [
      { label: 'Case 1', value: '11 spiders, 11 webs, 11 days', tone: 'blue' },
      { label: 'Case 2', value: '1 spider, 1 web', tone: 'indigo' },
    ],
    answerLabel: 'Number of Days',
    answerPlaceholder: 'Enter number of days',
    expectedAnswer: '11',
    unitSuffix: 'days',
    formulaHeading: '(M₁ × D₁) / W₁ = (M₂ × D₂) / W₂',
    solutionWorking: [
      '(11 × 11) / 11 = (1 × D₂) / 1',
      '11 = D₂ ⇒ 11 days',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: 'Apply (M₁ × D₁) / W₁ = (M₂ × D₂) / W₂' },
      { stepNumber: 2, calculation: '(11 × 11) / 11 = (1 × D₂) / 1 ⇒ D₂ = 11 days' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q19
  {
    id: 'cgbse-g10-math-c5-ex3-q19',
    exerciseId: 'cgbse-g10-math-c5-ex3',
    batchNumber: 5,
    questionNumber: 19,
    shortLabel: '19',
    questionType: 'expression',
    questionText:
      'Two taps together fill a tank in 6 hours. One tap alone fills it in 10 hours. How many hours will the second tap alone take?',
    givenItems: [
      { label: 'Both taps together', value: '6 hours', tone: 'blue' },
      { label: 'First tap alone', value: '10 hours', tone: 'indigo' },
    ],
    answerLabel: 'Hours for Second Tap',
    answerPlaceholder: 'Enter number of hours',
    expectedAnswer: '15',
    unitSuffix: 'hours',
    formulaHeading: 'Second Tap Rate = Combined Rate - First Tap Rate',
    solutionWorking: [
      'Combined 1-hour work = 1/6',
      'First tap 1-hour work = 1/10',
      'Second tap 1-hour work = 1/6 - 1/10 = (5 - 3)/30 = 2/30 = 1/15',
      'Second tap alone takes 15 hours.',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: 'Second tap 1-hour work = 1/6 - 1/10 = 2/30 = 1/15' },
      { stepNumber: 2, calculation: 'Therefore, the second tap alone takes 15 hours' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
];
