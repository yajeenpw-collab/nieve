/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {
  InteractiveExerciseQuestion,
  PolynomialExerciseInfo,
} from './cgbseClass10MathPolynomialsData';

export const BANKING_TAX_CHAPTER_ID = 'cgbse-g10-math-c8';

export const BANKING_TAX_STORAGE_KEY_PREFIX =
  'nieve_cgbse_g10_math_banking_tax_questions_';

export const BANKING_TAX_EXERCISES: PolynomialExerciseInfo[] = [
  {
    id: 'cgbse-g10-math-c8-ex1',
    exerciseNumber: 1,
    title: 'Exercise 1: Recurring & Fixed Deposits',
    description:
      'Calculating interest, rate, and maturity amount for recurring deposits and compounded fixed deposits.',
  },
  {
    id: 'cgbse-g10-math-c8-ex2',
    exerciseNumber: 2,
    title: 'Exercise 2: Income Tax & Rebates',
    description:
      'Computing taxable income, savings and donation exemptions, tax slabs, education cess, and final-month tax.',
  },
];

/**
 * Verified CGBSE Class 10 Mathematics Chapter 8 Exercise 1 Questions (12 Qs)
 * Topic: Recurring & Fixed Deposits
 */
export const VERIFIED_BANKING_TAX_EX1_QUESTIONS: InteractiveExerciseQuestion[] = [
  // Q1
  {
    id: 'cgbse-g10-math-c8-ex1-q1',
    exerciseId: 'cgbse-g10-math-c8-ex1',
    batchNumber: 1,
    questionNumber: 1,
    shortLabel: '1',
    questionType: 'expression',
    questionText:
      'Karim deposits ₹150 per month for 2 years in an SBI Recurring Deposit account at 5% p.a. Find the maturity amount paid by the bank.',
    givenItems: [
      { label: 'Monthly Deposit (P)', value: '₹150', tone: 'blue' },
      { label: 'Time (n)', value: '2 years = 24 months', tone: 'indigo' },
      { label: 'Rate (r)', value: '5% p.a.', tone: 'emerald' },
    ],
    answerLabel: 'Maturity Amount (₹)',
    answerPlaceholder: 'Enter amount',
    unitSuffix: '₹',
    expectedAnswer: '3787.5',
    formulaHeading: 'I = (P × r / 100) × (1 / 12) × [n(n + 1) / 2]',
    solutionWorking: [
      'I = (150 × 5 / 100) × (1 / 12) × [24 × 25 / 2]',
      'I = 7.5 × (1 / 12) × 300 = 187.50',
      'Total deposits = P × n = 150 × 24 = 3600',
      'Maturity Amount = 3600 + 187.50 = 3787.50',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: 'n = 2 × 12 = 24 months' },
      { stepNumber: 2, calculation: 'I = (150 × 5 / 100) × (1 / 12) × (24 × 25 / 2) = 7.5 × 25 = 187.50' },
      { stepNumber: 3, calculation: 'Total deposits = 150 × 24 = 3600' },
      { stepNumber: 4, calculation: 'Maturity Amount = 3600 + 187.50 = ₹3787.50' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q2
  {
    id: 'cgbse-g10-math-c8-ex1-q2',
    exerciseId: 'cgbse-g10-math-c8-ex1',
    batchNumber: 1,
    questionNumber: 2,
    shortLabel: '2',
    questionType: 'expression',
    questionText:
      'Reshma deposits ₹200 per month for 5 years in a PNB Recurring Deposit account at 6% p.a. Find the maturity amount.',
    givenItems: [
      { label: 'Monthly Deposit (P)', value: '₹200', tone: 'blue' },
      { label: 'Time (n)', value: '5 years = 60 months', tone: 'indigo' },
      { label: 'Rate (r)', value: '6% p.a.', tone: 'emerald' },
    ],
    answerLabel: 'Maturity Amount (₹)',
    answerPlaceholder: 'Enter amount',
    unitSuffix: '₹',
    expectedAnswer: '13830',
    formulaHeading: 'I = (P × r / 100) × (1 / 12) × [n(n + 1) / 2]',
    solutionWorking: [
      'I = (200 × 6 / 100) × (1 / 12) × [60 × 61 / 2]',
      'I = 12 × (1 / 12) × 1830 = 1830',
      'Total deposits = 200 × 60 = 12000',
      'Maturity Amount = 12000 + 1830 = 13830',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: 'n = 5 × 12 = 60 months' },
      { stepNumber: 2, calculation: 'I = (200 × 6 / 100) × (1 / 12) × (60 × 61 / 2) = 1830' },
      { stepNumber: 3, calculation: 'Total deposits = 200 × 60 = 12000' },
      { stepNumber: 4, calculation: 'Maturity Amount = 12000 + 1830 = ₹13830' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q3
  {
    id: 'cgbse-g10-math-c8-ex1-q3',
    exerciseId: 'cgbse-g10-math-c8-ex1',
    batchNumber: 1,
    questionNumber: 3,
    shortLabel: '3',
    questionType: 'expression',
    questionText:
      'Rohan deposits ₹50 per month for 5 years in a Post Office Recurring Deposit account at 5% p.a. Find the maturity amount.',
    givenItems: [
      { label: 'Monthly Deposit (P)', value: '₹50', tone: 'blue' },
      { label: 'Time (n)', value: '5 years = 60 months', tone: 'indigo' },
      { label: 'Rate (r)', value: '5% p.a.', tone: 'emerald' },
    ],
    answerLabel: 'Maturity Amount (₹)',
    answerPlaceholder: 'Enter amount',
    unitSuffix: '₹',
    expectedAnswer: '3381.25',
    formulaHeading: 'I = (P × r / 100) × (1 / 12) × [n(n + 1) / 2]',
    solutionWorking: [
      'I = (50 × 5 / 100) × (1 / 12) × [60 × 61 / 2]',
      'I = 2.5 × (1 / 12) × 1830 = 381.25',
      'Total deposits = 50 × 60 = 3000',
      'Maturity Amount = 3000 + 381.25 = 3381.25',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: 'n = 5 × 12 = 60 months' },
      { stepNumber: 2, calculation: 'I = (50 × 5 / 100) × (1 / 12) × (60 × 61 / 2) = 381.25' },
      { stepNumber: 3, calculation: 'Total deposits = 50 × 60 = 3000' },
      { stepNumber: 4, calculation: 'Maturity Amount = 3000 + 381.25 = ₹3381.25' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q4
  {
    id: 'cgbse-g10-math-c8-ex1-q4',
    exerciseId: 'cgbse-g10-math-c8-ex1',
    batchNumber: 2,
    questionNumber: 4,
    shortLabel: '4',
    questionType: 'expression',
    questionText:
      'Padmini deposits ₹100 per month for 10 years in a District Cooperative Bank RD account and earns ₹3,025 as interest. Find the annual rate of interest.',
    givenItems: [
      { label: 'Monthly Deposit (P)', value: '₹100', tone: 'blue' },
      { label: 'Time (n)', value: '10 years = 120 months', tone: 'indigo' },
      { label: 'Interest (I)', value: '₹3,025', tone: 'amber' },
    ],
    answerLabel: 'Annual Rate (%)',
    answerPlaceholder: 'Enter rate',
    unitSuffix: '%',
    expectedAnswer: '5',
    formulaHeading: 'I = (P × r / 100) × (1 / 12) × [n(n + 1) / 2]',
    solutionWorking: [
      '3025 = (100 × r / 100) × (1 / 12) × [120 × 121 / 2]',
      '3025 = r × (1 / 12) × 7260 = 605r',
      'r = 3025 / 605 = 5%',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: 'n = 10 × 12 = 120 months' },
      { stepNumber: 2, calculation: '3025 = (100 × r / 100) × (1 / 12) × (120 × 121 / 2)' },
      { stepNumber: 3, calculation: '3025 = 605r ⇒ r = 3025 / 605 = 5%' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q5
  {
    id: 'cgbse-g10-math-c8-ex1-q5',
    exerciseId: 'cgbse-g10-math-c8-ex1',
    batchNumber: 2,
    questionNumber: 5,
    shortLabel: '5',
    questionType: 'expression',
    questionText:
      'Kishan deposits ₹250 per month for 3 years in a bank RD account at 5% p.a. Find the maturity amount.',
    givenItems: [
      { label: 'Monthly Deposit (P)', value: '₹250', tone: 'blue' },
      { label: 'Time (n)', value: '3 years = 36 months', tone: 'indigo' },
      { label: 'Rate (r)', value: '5% p.a.', tone: 'emerald' },
    ],
    answerLabel: 'Maturity Amount (₹)',
    answerPlaceholder: 'Enter amount',
    unitSuffix: '₹',
    expectedAnswer: '9693.75',
    formulaHeading: 'I = (P × r / 100) × (1 / 12) × [n(n + 1) / 2]',
    solutionWorking: [
      'I = (250 × 5 / 100) × (1 / 12) × [36 × 37 / 2]',
      'I = 12.5 × (1 / 12) × 666 = 693.75',
      'Total deposits = 250 × 36 = 9000',
      'Maturity Amount = 9000 + 693.75 = 9693.75',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: 'n = 3 × 12 = 36 months' },
      { stepNumber: 2, calculation: 'I = (250 × 5 / 100) × (1 / 12) × (36 × 37 / 2) = 693.75' },
      { stepNumber: 3, calculation: 'Total deposits = 250 × 36 = 9000' },
      { stepNumber: 4, calculation: 'Maturity Amount = 9000 + 693.75 = ₹9693.75' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q6
  {
    id: 'cgbse-g10-math-c8-ex1-q6',
    exerciseId: 'cgbse-g10-math-c8-ex1',
    batchNumber: 2,
    questionNumber: 6,
    shortLabel: '6',
    questionType: 'expression',
    questionText:
      'Rajat deposits ₹100 per month for 3 years in a Central Bank of India RD account and earns ₹222 as interest. Find the annual rate of interest.',
    givenItems: [
      { label: 'Monthly Deposit (P)', value: '₹100', tone: 'blue' },
      { label: 'Time (n)', value: '3 years = 36 months', tone: 'indigo' },
      { label: 'Interest (I)', value: '₹222', tone: 'amber' },
    ],
    answerLabel: 'Annual Rate (%)',
    answerPlaceholder: 'Enter rate',
    unitSuffix: '%',
    expectedAnswer: '4',
    formulaHeading: 'I = (P × r / 100) × (1 / 12) × [n(n + 1) / 2]',
    solutionWorking: [
      '222 = (100 × r / 100) × (1 / 12) × [36 × 37 / 2]',
      '222 = r × 55.5',
      'r = 222 / 55.5 = 4%',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: 'n = 3 × 12 = 36 months' },
      { stepNumber: 2, calculation: '222 = (100 × r / 100) × (1 / 12) × (36 × 37 / 2) = 55.5r' },
      { stepNumber: 3, calculation: 'r = 222 / 55.5 = 4%' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q7
  {
    id: 'cgbse-g10-math-c8-ex1-q7',
    exerciseId: 'cgbse-g10-math-c8-ex1',
    batchNumber: 3,
    questionNumber: 7,
    shortLabel: '7',
    questionType: 'expression',
    questionText:
      'Kishan deposits ₹20,000 in an Allahabad Bank Fixed Deposit for 1 year at 16% p.a., compounded quarterly. Find the maturity amount (to 2 decimal places).',
    givenItems: [
      { label: 'Principal (P)', value: '₹20,000', tone: 'blue' },
      { label: 'Annual Rate', value: '16% p.a. (4%/quarter)', tone: 'emerald' },
      { label: 'Periods (n)', value: '1 year = 4 quarters', tone: 'indigo' },
    ],
    answerLabel: 'Maturity Amount (₹)',
    answerPlaceholder: 'Enter amount',
    unitSuffix: '₹',
    expectedAnswer: '23397.17',
    formulaHeading: 'A = P(1 + r / 100)ⁿ',
    solutionWorking: [
      'Compounded quarterly: r = 16 / 4 = 4% per quarter, n = 4 quarters.',
      'A = 20000 × (1 + 4/100)⁴ = 20000 × (26/25)⁴',
      'A = 20000 × 456976 / 390625 = 23397.1712 ≈ ₹23,397.17',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: 'r = 16% / 4 = 4% per quarter; n = 4 quarters' },
      { stepNumber: 2, calculation: 'A = 20000 × (26/25)⁴ = 20000 × (456976 / 390625)' },
      { stepNumber: 3, calculation: 'A = 23397.1712 ≈ ₹23,397.17' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q8
  {
    id: 'cgbse-g10-math-c8-ex1-q8',
    exerciseId: 'cgbse-g10-math-c8-ex1',
    batchNumber: 3,
    questionNumber: 8,
    shortLabel: '8',
    questionType: 'expression',
    questionText:
      'Hemcharan deposits ₹1,00,000 in a Grameen Bank Fixed Deposit for 1 year 6 months at 8% p.a., compounded quarterly. Find the maturity amount (to 2 decimal places).',
    givenItems: [
      { label: 'Principal (P)', value: '₹1,00,000', tone: 'blue' },
      { label: 'Annual Rate', value: '8% p.a. (2%/quarter)', tone: 'emerald' },
      { label: 'Periods (n)', value: '1.5 years = 6 quarters', tone: 'indigo' },
    ],
    answerLabel: 'Maturity Amount (₹)',
    answerPlaceholder: 'Enter amount',
    unitSuffix: '₹',
    expectedAnswer: '112616.24',
    formulaHeading: 'A = P(1 + r / 100)ⁿ',
    solutionWorking: [
      'Compounded quarterly: r = 8 / 4 = 2% per quarter, n = 6 quarters.',
      'A = 100000 × (1 + 2/100)⁶ = 100000 × (51/50)⁶',
      'A = 100000 × 1.126162419 ≈ ₹1,12,616.24',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: 'r = 8% / 4 = 2% per quarter; n = 1.5 × 4 = 6 quarters' },
      { stepNumber: 2, calculation: 'A = 100000 × (51/50)⁶ = 100000 × 1.126162419' },
      { stepNumber: 3, calculation: 'A = 112616.2419 ≈ ₹1,12,616.24' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q9
  {
    id: 'cgbse-g10-math-c8-ex1-q9',
    exerciseId: 'cgbse-g10-math-c8-ex1',
    batchNumber: 3,
    questionNumber: 9,
    shortLabel: '9',
    questionType: 'expression',
    questionText:
      'A person invests ₹2,00,000 in a Fixed Deposit for 2 years at 4% p.a., compounded annually. Find the maturity amount.',
    givenItems: [
      { label: 'Principal (P)', value: '₹2,00,000', tone: 'blue' },
      { label: 'Rate (r)', value: '4% p.a.', tone: 'emerald' },
      { label: 'Periods (n)', value: '2 years', tone: 'indigo' },
    ],
    answerLabel: 'Maturity Amount (₹)',
    answerPlaceholder: 'Enter amount',
    unitSuffix: '₹',
    expectedAnswer: '216320',
    formulaHeading: 'A = P(1 + r / 100)ⁿ',
    solutionWorking: [
      'A = 200000 × (1 + 4/100)² = 200000 × (26/25)²',
      'A = 200000 × 676 / 625 = 320 × 676 = ₹2,16,320',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: 'A = 200000 × (1 + 4/100)² = 200000 × (26/25)²' },
      { stepNumber: 2, calculation: 'A = 200000 × 1.0816 = ₹2,16,320' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q10
  {
    id: 'cgbse-g10-math-c8-ex1-q10',
    exerciseId: 'cgbse-g10-math-c8-ex1',
    batchNumber: 4,
    questionNumber: 10,
    shortLabel: '10',
    questionType: 'expression',
    questionText:
      'Nilesh opens a Fixed Deposit of ₹50,000 in Bank of India for 1 year at 8% p.a., compounded quarterly. Find the maturity amount (to 2 decimal places).',
    givenItems: [
      { label: 'Principal (P)', value: '₹50,000', tone: 'blue' },
      { label: 'Annual Rate', value: '8% p.a. (2%/quarter)', tone: 'emerald' },
      { label: 'Periods (n)', value: '1 year = 4 quarters', tone: 'indigo' },
    ],
    answerLabel: 'Maturity Amount (₹)',
    answerPlaceholder: 'Enter amount',
    unitSuffix: '₹',
    expectedAnswer: '54121.61',
    alternateExpectedAnswers: ['54121.6', '54121.60'],
    formulaHeading: 'A = P(1 + r / 100)ⁿ',
    solutionWorking: [
      'Compounded quarterly: r = 8 / 4 = 2% per quarter, n = 4 quarters.',
      'A = 50000 × (1 + 2/100)⁴ = 50000 × (51/50)⁴',
      'A = 50000 × 1.08243216 = 54121.608 ≈ ₹54,121.61 (textbook truncated: ₹54,121.60)',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: 'r = 8% / 4 = 2% per quarter; n = 4 quarters' },
      { stepNumber: 2, calculation: 'A = 50000 × (51/50)⁴ = 50000 × 1.08243216 = 54121.608' },
      { stepNumber: 3, calculation: 'Rounded to 2 decimals: ₹54,121.61 (truncated textbook value: ₹54,121.60)' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q11
  {
    id: 'cgbse-g10-math-c8-ex1-q11',
    exerciseId: 'cgbse-g10-math-c8-ex1',
    batchNumber: 4,
    questionNumber: 11,
    shortLabel: '11',
    questionType: 'expression',
    questionText:
      'Pushpa invests ₹60,000 in a Fixed Deposit for 1 year 6 months at 12% p.a., compounded half-yearly. Find the maturity amount.',
    givenItems: [
      { label: 'Principal (P)', value: '₹60,000', tone: 'blue' },
      { label: 'Annual Rate', value: '12% p.a. (6%/half-year)', tone: 'emerald' },
      { label: 'Periods (n)', value: '1.5 years = 3 half-years', tone: 'indigo' },
    ],
    answerLabel: 'Maturity Amount (₹)',
    answerPlaceholder: 'Enter amount',
    unitSuffix: '₹',
    expectedAnswer: '71460.96',
    formulaHeading: 'A = P(1 + r / 100)ⁿ',
    solutionWorking: [
      'Compounded half-yearly: r = 12 / 2 = 6% per half-year, n = 3 half-years.',
      'A = 60000 × (1 + 6/100)³ = 60000 × (53/50)³',
      'A = 60000 × 1.191016 = ₹71,460.96',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: 'r = 12% / 2 = 6% per half-year; n = 3 half-years' },
      { stepNumber: 2, calculation: 'A = 60000 × (53/50)³ = 60000 × (148877 / 125000)' },
      { stepNumber: 3, calculation: 'A = ₹71,460.96' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q12
  {
    id: 'cgbse-g10-math-c8-ex1-q12',
    exerciseId: 'cgbse-g10-math-c8-ex1',
    batchNumber: 4,
    questionNumber: 12,
    shortLabel: '12',
    questionType: 'expression',
    questionText:
      'Shriram deposits ₹20,000 in a Fixed Deposit for 2 years at 6% p.a., compounded half-yearly. Find the maturity amount (to 2 decimal places).',
    givenItems: [
      { label: 'Principal (P)', value: '₹20,000', tone: 'blue' },
      { label: 'Annual Rate', value: '6% p.a. (3%/half-year)', tone: 'emerald' },
      { label: 'Periods (n)', value: '2 years = 4 half-years', tone: 'indigo' },
    ],
    answerLabel: 'Maturity Amount (₹)',
    answerPlaceholder: 'Enter amount',
    unitSuffix: '₹',
    expectedAnswer: '22510.18',
    alternateExpectedAnswers: ['22510.17'],
    formulaHeading: 'A = P(1 + r / 100)ⁿ',
    solutionWorking: [
      'Compounded half-yearly: r = 6 / 2 = 3% per half-year, n = 4 half-years.',
      'A = 20000 × (1 + 3/100)⁴ = 20000 × (1.03)⁴',
      'A = 20000 × 1.12550881 = 22510.1762 ≈ ₹22,510.18 (textbook truncated: ₹22,510.17)',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: 'r = 6% / 2 = 3% per half-year; n = 2 × 2 = 4 half-years' },
      { stepNumber: 2, calculation: 'A = 20000 × (1.03)⁴ = 20000 × 1.12550881 = 22510.1762' },
      { stepNumber: 3, calculation: 'Rounded to 2 decimals: ₹22,510.18 (truncated textbook value: ₹22,510.17)' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
];

/**
 * Verified CGBSE Class 10 Mathematics Chapter 8 Exercise 2 Questions (7 Qs)
 * Topic: Income Tax & Rebates
 */
export const VERIFIED_BANKING_TAX_EX2_QUESTIONS: InteractiveExerciseQuestion[] = [
  // Q1
  {
    id: 'cgbse-g10-math-c8-ex2-q1',
    exerciseId: 'cgbse-g10-math-c8-ex2',
    batchNumber: 1,
    questionNumber: 1,
    shortLabel: '1',
    questionType: 'expression',
    questionText:
      'FY 2013-14. A government employee earns ₹4,10,000/year (excl. HRA). Savings: ₹4,000/month GPF, ₹24,000/year LIC, ₹25,000 NSC (savings cap ₹1,00,000). Donations: ₹20,000 to PM Relief Fund (100% exempt) and ₹12,000 to an old-age home (50% exempt). Slabs: up to ₹2,00,000 Nil; ₹2,00,001–₹5,00,000 10%; ₹5,00,001–₹10,00,000 20%; Education cess 2% + Secondary & Higher Education cess 1% (total 3%). Find total income tax payable.',
    givenItems: [
      { label: 'Annual Income', value: '₹4,10,000', tone: 'blue' },
      { label: 'Savings Cap', value: '₹1,00,000', tone: 'indigo' },
      { label: 'Cess Rate', value: '2% + 1% = 3%', tone: 'amber' },
    ],
    answerLabel: 'Total Tax Payable (₹)',
    answerPlaceholder: 'Enter tax amount',
    unitSuffix: '₹',
    expectedAnswer: '8961',
    formulaHeading: 'Total Tax = Base Tax + Education Cess (3%)',
    solutionWorking: [
      'Exempt donations = 20000 + (50% of 12000) = 20000 + 6000 = 26000',
      'Savings = (4000 × 12) + 24000 + 25000 = 48000 + 24000 + 25000 = 97000 (≤ 100000)',
      'Taxable income = 410000 - 26000 - 97000 = 287000',
      'Base tax = 10% of (287000 - 200000) = 10% of 87000 = 8700',
      'Cess = 2% (174) + 1% (87) = 261',
      'Total tax payable = 8700 + 261 = ₹8,961',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: 'Donations exempt = 20000 + 6000 = ₹26,000' },
      { stepNumber: 2, calculation: 'Savings = 48000 + 24000 + 25000 = ₹97,000 (within ₹1,00,000 cap)' },
      { stepNumber: 3, calculation: 'Taxable income = 410000 - 26000 - 97000 = ₹2,87,000' },
      { stepNumber: 4, calculation: 'Base tax = 10% of 87000 = ₹8,700; Cess = 174 + 87 = ₹261; Total = ₹8,961' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q2
  {
    id: 'cgbse-g10-math-c8-ex2-q2',
    exerciseId: 'cgbse-g10-math-c8-ex2',
    batchNumber: 1,
    questionNumber: 2,
    shortLabel: '2',
    questionType: 'expression',
    questionText:
      "FY 2013-14. Naveen's annual salary is ₹7,20,000. Savings: ₹4,000/month GPF, ₹20,000 LIC, ₹30,000 NSC (cap ₹1,00,000). Donation: ₹15,000 to an orphanage (50% exempt). Slabs: up to ₹2,00,000 Nil; ₹2,00,001–₹5,00,000 10%; ₹5,00,001–₹10,00,000 20%; above ₹10,00,000 30%; total education cess 3% (2% + 1%). Find total tax payable.",
    givenItems: [
      { label: 'Annual Income', value: '₹7,20,000', tone: 'blue' },
      { label: 'Savings Cap', value: '₹1,00,000', tone: 'indigo' },
      { label: 'Cess Rate', value: '3% (2% + 1%)', tone: 'amber' },
    ],
    answerLabel: 'Total Tax Payable (₹)',
    answerPlaceholder: 'Enter tax amount',
    unitSuffix: '₹',
    expectedAnswer: '54487',
    formulaHeading: 'Total Tax = Slab Tax + Education Cess (3%)',
    solutionWorking: [
      'Donation exempt = 50% of 15000 = 7500',
      'Savings = (4000 × 12) + 20000 + 30000 = 98000 (≤ 100000)',
      'Taxable income = 720000 - 7500 - 98000 = 614500',
      'Base tax = 10% of 300000 + 20% of 114500 = 30000 + 22900 = 52900',
      'Cess = 3% of 52900 = 1587',
      'Total tax payable = 52900 + 1587 = ₹54,487',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: 'Donation exempt = 50% of 15000 = ₹7,500' },
      { stepNumber: 2, calculation: 'Savings = 48000 + 20000 + 30000 = ₹98,000 (within ₹1,00,000 cap)' },
      { stepNumber: 3, calculation: 'Taxable income = 720000 - 7500 - 98000 = ₹6,14,500' },
      { stepNumber: 4, calculation: 'Base tax = 30000 + 22900 = ₹52,900; Cess = ₹1,587; Total = ₹54,487' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q3
  {
    id: 'cgbse-g10-math-c8-ex2-q3',
    exerciseId: 'cgbse-g10-math-c8-ex2',
    batchNumber: 1,
    questionNumber: 3,
    shortLabel: '3',
    questionType: 'expression',
    questionText:
      "FY 2008-09. Ramesh's annual income is ₹3,00,000. Savings: ₹1,000/month GPF and ₹12,000/year LIC (cap ₹1,00,000). Slabs: up to ₹1,50,000 Nil; above ₹1,50,000 10%; education cess 3%. Find total tax payable.",
    givenItems: [
      { label: 'Annual Income', value: '₹3,00,000', tone: 'blue' },
      { label: 'Nil Slab', value: 'Up to ₹1,50,000', tone: 'emerald' },
      { label: 'Cess Rate', value: '3%', tone: 'amber' },
    ],
    answerLabel: 'Total Tax Payable (₹)',
    answerPlaceholder: 'Enter tax amount',
    unitSuffix: '₹',
    expectedAnswer: '12978',
    formulaHeading: 'Total Tax = Base Tax + Education Cess (3%)',
    solutionWorking: [
      'Savings = (1000 × 12) + 12000 = 24000 (≤ 100000)',
      'Taxable income = 300000 - 24000 = 276000',
      'Base tax = 10% of (276000 - 150000) = 10% of 126000 = 12600',
      'Cess = 3% of 12600 = 378',
      'Total tax payable = 12600 + 378 = ₹12,978',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: 'Savings = 12000 + 12000 = ₹24,000' },
      { stepNumber: 2, calculation: 'Taxable income = 300000 - 24000 = ₹2,76,000' },
      { stepNumber: 3, calculation: 'Base tax = 10% of 126000 = ₹12,600' },
      { stepNumber: 4, calculation: 'Cess = 3% of 12600 = ₹378; Total = ₹12,978' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q4
  {
    id: 'cgbse-g10-math-c8-ex2-q4',
    exerciseId: 'cgbse-g10-math-c8-ex2',
    batchNumber: 2,
    questionNumber: 4,
    shortLabel: '4',
    questionType: 'expression',
    questionText:
      'FY 2014-15. A bank employee earns ₹40,000/month (excl. HRA). Savings: ₹42,000/year GPF and ₹6,000 half-yearly LIC (cap ₹1,00,000). Slabs: up to ₹2,50,000 Nil; ₹2,50,001–₹5,00,000 10%; ₹5,00,001–₹10,00,000 20%; above ₹10,00,000 30%; education cess 3%. If ₹1,600/month tax is deducted for the first 11 months, find the tax payable in the final (12th) month.',
    givenItems: [
      { label: 'Monthly Income', value: '₹40,000', tone: 'blue' },
      { label: 'LIC Premium', value: '₹6,000 half-yearly', tone: 'indigo' },
      { label: 'Advance TDS', value: '₹1,600 × 11 months', tone: 'amber' },
    ],
    answerLabel: '12th Month Tax Payable (₹)',
    answerPlaceholder: 'Enter tax amount',
    unitSuffix: '₹',
    expectedAnswer: '528',
    formulaHeading: 'Final Month Tax = Annual Tax − Paid in 11 Months',
    solutionWorking: [
      'Annual income = 40000 × 12 = 480000',
      'Savings = 42000 + (6000 × 2) = 54000 (≤ 100000)',
      'Taxable income = 480000 - 54000 = 426000',
      'Base tax = 10% of (426000 - 250000) = 10% of 176000 = 17600',
      'Cess = 3% of 17600 = 528; Total annual tax = 17600 + 528 = 18128',
      'Paid in first 11 months = 1600 × 11 = 17600',
      '12th month tax payable = 18128 - 17600 = ₹528',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: 'Annual income = 40000 × 12 = ₹4,80,000; Savings = 42000 + 12000 = ₹54,000' },
      { stepNumber: 2, calculation: 'Taxable income = 480000 - 54000 = ₹4,26,000' },
      { stepNumber: 3, calculation: 'Base tax = 10% of 176000 = ₹17,600; Cess = 3% of 17600 = ₹528; Total = ₹18,128' },
      { stepNumber: 4, calculation: 'Paid in 11 months = 1600 × 11 = ₹17,600; 12th month = 18128 - 17600 = ₹528' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q5
  {
    id: 'cgbse-g10-math-c8-ex2-q5',
    exerciseId: 'cgbse-g10-math-c8-ex2',
    batchNumber: 2,
    questionNumber: 5,
    shortLabel: '5',
    questionType: 'expression',
    questionText:
      "FY 2012-13. Rajesh's annual income is ₹5,25,000. Savings: ₹8,000/month GPF and ₹8,000/year LIC (total ₹1,04,000; exemption capped at ₹1,00,000). Slabs: up to ₹2,00,000 Nil; above ₹2,00,000 10%; education cess 3%. Find total tax payable.",
    givenItems: [
      { label: 'Annual Income', value: '₹5,25,000', tone: 'blue' },
      { label: 'Total Savings', value: '₹1,04,000 (cap ₹1,00,000)', tone: 'indigo' },
      { label: 'Cess Rate', value: '3%', tone: 'amber' },
    ],
    answerLabel: 'Total Tax Payable (₹)',
    answerPlaceholder: 'Enter tax amount',
    unitSuffix: '₹',
    expectedAnswer: '23175',
    formulaHeading: 'Total Tax = Base Tax + Education Cess (3%)',
    solutionWorking: [
      'Total savings = (8000 × 12) + 8000 = 104000 → exemption capped at 100000',
      'Taxable income = 525000 - 100000 = 425000',
      'Base tax = 10% of (425000 - 200000) = 10% of 225000 = 22500',
      'Cess = 3% of 22500 = 675',
      'Total tax payable = 22500 + 675 = ₹23,175',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: 'Savings = 96000 + 8000 = ₹1,04,000 → capped at ₹1,00,000' },
      { stepNumber: 2, calculation: 'Taxable income = 525000 - 100000 = ₹4,25,000' },
      { stepNumber: 3, calculation: 'Base tax = 10% of 225000 = ₹22,500' },
      { stepNumber: 4, calculation: 'Cess = 3% of 22500 = ₹675; Total = ₹23,175' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q6
  {
    id: 'cgbse-g10-math-c8-ex2-q6',
    exerciseId: 'cgbse-g10-math-c8-ex2',
    batchNumber: 2,
    questionNumber: 6,
    shortLabel: '6',
    questionType: 'dual-input',
    questionText:
      "FY 2014-15. Smt. Bhavna's annual income (excl. HRA) is ₹6,00,000. Savings: ₹48,000/year GPF and ₹25,000/year LIC (cap ₹1,00,000). Slabs: up to ₹2,50,000 Nil; ₹2,50,001–₹5,00,000 10%; ₹5,00,001–₹10,00,000 20%; education cess 3%. She pays ₹1,500/month tax for the first 11 months. Enter: (1) Total annual tax payable (₹), and (2) Remaining tax payable in the final month (₹).",
    givenItems: [
      { label: 'Annual Income', value: '₹6,00,000', tone: 'blue' },
      { label: 'Savings (GPF + LIC)', value: '₹48,000 + ₹25,000', tone: 'indigo' },
      { label: 'Advance TDS', value: '₹1,500 × 11 months', tone: 'amber' },
    ],
    fieldA: { label: 'Total annual tax (₹)', placeholder: 'Enter total tax', expected: '31312', unitSuffix: '₹' },
    fieldB: { label: 'Final month tax (₹)', placeholder: 'Enter remaining tax', expected: '14812', unitSuffix: '₹' },
    formulaHeading: 'Remaining Tax = Total Annual Tax − Paid in 11 Months',
    solutionWorking: [
      'Savings = 48000 + 25000 = 73000 (≤ 100000)',
      'Taxable income = 600000 - 73000 = 527000',
      'Base tax = 10% of 250000 + 20% of 27000 = 25000 + 5400 = 30400',
      'Cess = 3% of 30400 = 912; Total annual tax = 30400 + 912 = ₹31,312',
      'Paid in first 11 months = 1500 × 11 = 16500',
      'Remaining tax in final month = 31312 - 16500 = ₹14,812',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: 'Savings = 48000 + 25000 = ₹73,000; Taxable = 600000 - 73000 = ₹5,27,000' },
      { stepNumber: 2, calculation: 'Base tax = 25000 + (20% of 27000) = 25000 + 5400 = ₹30,400' },
      { stepNumber: 3, calculation: 'Cess = 3% of 30400 = ₹912; Total annual tax = ₹31,312' },
      { stepNumber: 4, calculation: 'Paid in 11 months = ₹16,500; Final month tax = 31312 - 16500 = ₹14,812' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q7
  {
    id: 'cgbse-g10-math-c8-ex2-q7',
    exerciseId: 'cgbse-g10-math-c8-ex2',
    batchNumber: 2,
    questionNumber: 7,
    shortLabel: '7',
    questionType: 'expression',
    questionText:
      "FY 2012-13. An officer's annual income (excl. HRA) is ₹7,20,000. Savings: ₹4,000/month GPF, ₹3,000/month LIC, ₹30,000 NSC (total ₹1,14,000; exemption capped at ₹1,00,000). Donation: ₹20,000 to an orphanage (50% exempt). Slabs: up to ₹2,00,000 Nil; ₹2,00,001–₹5,00,000 10%; ₹5,00,001–₹10,00,000 20%; above ₹10,00,000 30%; education cess 3%. Find total tax payable.",
    givenItems: [
      { label: 'Annual Income', value: '₹7,20,000', tone: 'blue' },
      { label: 'Savings Cap', value: '₹1,00,000 (from ₹1,14,000)', tone: 'indigo' },
      { label: 'Donation (50%)', value: '₹20,000 → ₹10,000', tone: 'emerald' },
    ],
    answerLabel: 'Total Tax Payable (₹)',
    answerPlaceholder: 'Enter tax amount',
    unitSuffix: '₹',
    expectedAnswer: '53560',
    formulaHeading: 'Total Tax = Slab Tax + Education Cess (3%)',
    solutionWorking: [
      'Donation exempt = 50% of 20000 = 10000',
      'Savings = (4000 × 12) + (3000 × 12) + 30000 = 48000 + 36000 + 30000 = 114000 → capped at 100000',
      'Taxable income = 720000 - 10000 - 100000 = 610000',
      'Base tax = 10% of 300000 + 20% of 110000 = 30000 + 22000 = 52000',
      'Cess = 3% of 52000 = 1560',
      'Total tax payable = 52000 + 1560 = ₹53,560',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: 'Donation exempt = 50% of 20000 = ₹10,000' },
      { stepNumber: 2, calculation: 'Savings = 114000 → capped at ₹1,00,000' },
      { stepNumber: 3, calculation: 'Taxable income = 720000 - 10000 - 100000 = ₹6,10,000' },
      { stepNumber: 4, calculation: 'Base tax = 30000 + 22000 = ₹52,000; Cess = ₹1,560; Total = ₹53,560' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
];
