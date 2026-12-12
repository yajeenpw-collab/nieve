/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface DivisionStep {
  stepNumber: number;
  calculation: string;
  explanation?: string;
}

export interface PolynomialQuestion {
  id: string;
  exerciseId: string;
  batchNumber: number;
  questionNumber: number;
  questionText: string;
  notes?: string;
  completed: boolean;
  createdAt: string;
}

export interface PolynomialDivisionQuestion extends PolynomialQuestion {
  dividend: string;
  divisor: string;
  variable: string;
  expectedQuotient: string;
  expectedRemainder: string;
  textbookWorking: string;
  steps: DivisionStep[];
  // Student interaction state
  userQuotient?: string;
  userRemainder?: string;
  isSubmitted?: boolean;
  isCorrect?: boolean;
  quotientCorrect?: boolean;
  remainderCorrect?: boolean;
  solutionRevealed?: boolean;
  attemptsCount?: number;
  firstAttemptCorrect?: boolean;
}

export interface PolynomialExerciseInfo {
  id: string;
  exerciseNumber: number;
  title: string;
  description: string;
}

export const POLYNOMIALS_CHAPTER_ID = 'cgbse-g10-math-c1';

export const POLYNOMIALS_EXERCISES: PolynomialExerciseInfo[] = [
  {
    id: 'cgbse-g10-math-c1-ex1',
    exerciseNumber: 1,
    title: 'Exercise 1',
    description: 'Polynomial division, quotient and remainder calculations.',
  },
  {
    id: 'cgbse-g10-math-c1-ex2',
    exerciseNumber: 2,
    title: 'Exercise 2',
    description: 'Practice problems, algebraic operations, and questions for Exercise 2.',
  },
  {
    id: 'cgbse-g10-math-c1-ex3',
    exerciseNumber: 3,
    title: 'Exercise 3',
    description: 'Practice problems, factor theorem, and questions for Exercise 3.',
  },
  {
    id: 'cgbse-g10-math-c1-ex4',
    exerciseNumber: 4,
    title: 'Exercise 4',
    description: 'Practice problems, remainder theorem, and questions for Exercise 4.',
  },
];

/**
 * Verified CGBSE Class 10 Mathematics Chapter 1 Exercise 1 Textbook Questions (Q1–Q3)
 */
export const VERIFIED_EXERCISE_1_QUESTIONS: PolynomialDivisionQuestion[] = [
  {
    id: 'cgbse-g10-math-c1-ex1-q1',
    exerciseId: 'cgbse-g10-math-c1-ex1',
    batchNumber: 1,
    questionNumber: 1,
    questionText: 'Divide the polynomial x² − x + 1 by x + 1 and find the quotient and remainder.',
    dividend: 'x² − x + 1',
    divisor: 'x + 1',
    variable: 'x',
    expectedQuotient: 'x − 2',
    expectedRemainder: '3',
    textbookWorking: [
      '                 x − 2',
      '          ______________',
      'x + 1  )  x² − x + 1',
      '           x² + x',
      '          -----------',
      '              −2x + 1',
      '              −2x − 2',
      '          -----------',
      '                     3',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: 'x² ÷ x = x' },
      { stepNumber: 2, calculation: 'x(x + 1) = x² + x' },
      { stepNumber: 3, calculation: 'Subtract to obtain −2x + 1.' },
      { stepNumber: 4, calculation: '−2x ÷ x = −2' },
      { stepNumber: 5, calculation: '−2(x + 1) = −2x − 2' },
      { stepNumber: 6, calculation: 'Subtract to obtain remainder 3.' },
    ],
    completed: false,
    createdAt: '2026-10-10T00:00:00.000Z',
  },
  {
    id: 'cgbse-g10-math-c1-ex1-q2',
    exerciseId: 'cgbse-g10-math-c1-ex1',
    batchNumber: 1,
    questionNumber: 2,
    questionText: 'Divide the polynomial 6x² − 5x + 1 by 2x − 1 and find the quotient and remainder.',
    dividend: '6x² − 5x + 1',
    divisor: '2x − 1',
    variable: 'x',
    expectedQuotient: '3x − 1',
    expectedRemainder: '0',
    textbookWorking: [
      '                 3x − 1',
      '          _______________',
      '2x − 1 )  6x² − 5x + 1',
      '           6x² − 3x',
      '          ------------',
      '                 −2x + 1',
      '                 −2x + 1',
      '          ------------',
      '                        0',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: '6x² ÷ 2x = 3x' },
      { stepNumber: 2, calculation: '3x(2x − 1) = 6x² − 3x' },
      { stepNumber: 3, calculation: 'Subtract to obtain −2x + 1.' },
      { stepNumber: 4, calculation: '−2x ÷ 2x = −1' },
      { stepNumber: 5, calculation: '−1(2x − 1) = −2x + 1' },
      { stepNumber: 6, calculation: 'Subtract to obtain remainder 0.' },
    ],
    completed: false,
    createdAt: '2026-10-10T00:00:00.000Z',
  },
  {
    id: 'cgbse-g10-math-c1-ex1-q3',
    exerciseId: 'cgbse-g10-math-c1-ex1',
    batchNumber: 1,
    questionNumber: 3,
    questionText: 'Divide the polynomial 2y³ + 4y² + 3y + 1 by y + 1 and find the quotient and remainder.',
    dividend: '2y³ + 4y² + 3y + 1',
    divisor: 'y + 1',
    variable: 'y',
    expectedQuotient: '2y² + 2y + 1',
    expectedRemainder: '0',
    textbookWorking: [
      '                  2y² + 2y + 1',
      '          ______________________',
      'y + 1  )  2y³ + 4y² + 3y + 1',
      '           2y³ + 2y²',
      '          -------------',
      '                   2y² + 3y + 1',
      '                   2y² + 2y',
      '          -------------------',
      '                            y + 1',
      '                            y + 1',
      '          -------------------',
      '                                  0',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: '2y³ ÷ y = 2y²' },
      { stepNumber: 2, calculation: '2y²(y + 1) = 2y³ + 2y²' },
      { stepNumber: 3, calculation: 'Subtract to obtain 2y² + 3y + 1.' },
      { stepNumber: 4, calculation: '2y² ÷ y = 2y' },
      { stepNumber: 5, calculation: '2y(y + 1) = 2y² + 2y' },
      { stepNumber: 6, calculation: 'Subtract to obtain y + 1.' },
      { stepNumber: 7, calculation: 'y ÷ y = 1' },
      { stepNumber: 8, calculation: '1(y + 1) = y + 1' },
      { stepNumber: 9, calculation: 'Subtract to obtain remainder 0.' },
    ],
    completed: false,
    createdAt: '2026-10-10T00:00:00.000Z',
  },
];

const STORAGE_KEY_PREFIX = 'nieve_cgbse_g10_math_polynomials_questions_';

// Normalize mathematical expressions for fair comparison
export function normalizeMathExpression(expr: string): string {
  if (!expr) return '';
  let s = expr.trim();
  // Standardize unicode dashes and minus signs
  s = s.replace(/[\u2212\u2013\u2014]/g, '-');
  // Standardize superscripts (², ³, ⁴ etc.)
  s = s
    .replace(/⁰/g, '^0')
    .replace(/¹/g, '^1')
    .replace(/²/g, '^2')
    .replace(/³/g, '^3')
    .replace(/⁴/g, '^4');
  // Remove multiplication symbols
  s = s.replace(/[*·]/g, '');
  // Remove all whitespace
  s = s.replace(/\s+/g, '');
  // Normalize +- and --
  s = s.replace(/\+-/g, '-');
  s = s.replace(/--/g, '+');
  s = s.toLowerCase();
  return s;
}

// Parse polynomial into map of degree -> coefficient for equivalence testing
function parsePolynomialTerms(expr: string, variable: string): Map<number, number> | null {
  const norm = normalizeMathExpression(expr);
  if (!norm) return null;
  const v = variable.toLowerCase();

  let s = norm;
  if (s.startsWith('+')) s = s.substring(1);

  // Pure constant number
  if (!s.includes(v)) {
    const num = Number(s);
    if (!isNaN(num)) {
      const map = new Map<number, number>();
      if (num !== 0) map.set(0, num);
      return map;
    }
    return null;
  }

  // Tokenize terms by + and - (excluding sign after ^)
  const terms: string[] = [];
  let current = '';
  for (let i = 0; i < s.length; i++) {
    const char = s[i];
    if ((char === '+' || char === '-') && i > 0 && s[i - 1] !== '^') {
      terms.push(current);
      current = char;
    } else {
      current += char;
    }
  }
  if (current) terms.push(current);

  const map = new Map<number, number>();
  for (const term of terms) {
    let t = term;
    let sign = 1;
    if (t.startsWith('-')) {
      sign = -1;
      t = t.substring(1);
    } else if (t.startsWith('+')) {
      t = t.substring(1);
    }

    let coeff = 1;
    let power = 0;

    if (t.includes(v)) {
      const parts = t.split(v);
      const coeffStr = parts[0];
      const powStr = parts[1];

      if (coeffStr === '') {
        coeff = 1;
      } else {
        const c = Number(coeffStr);
        if (isNaN(c)) return null;
        coeff = c;
      }

      if (powStr === '') {
        power = 1;
      } else if (powStr.startsWith('^')) {
        const p = Number(powStr.substring(1));
        if (isNaN(p)) return null;
        power = p;
      } else {
        return null;
      }
    } else {
      const c = Number(t);
      if (isNaN(c)) return null;
      coeff = c;
      power = 0;
    }

    const signedCoeff = sign * coeff;
    map.set(power, (map.get(power) || 0) + signedCoeff);
  }

  // Remove 0 coefficients
  for (const [k, vVal] of Array.from(map.entries())) {
    if (Math.abs(vVal) < 1e-9) map.delete(k);
  }
  return map;
}

/**
 * Checks mathematical equivalence of two algebraic expressions in a variable
 */
export function arePolynomialsEqual(user: string, expected: string, variable: string): boolean {
  const normUser = normalizeMathExpression(user);
  const normExp = normalizeMathExpression(expected);
  if (normUser === normExp) return true;

  const mapUser = parsePolynomialTerms(user, variable);
  const mapExp = parsePolynomialTerms(expected, variable);

  // Fallback to normalized string comparison if parsing fails
  if (!mapUser || !mapExp) return normUser === normExp;

  if (mapUser.size !== mapExp.size) return false;
  for (const [k, v] of Array.from(mapExp.entries())) {
    if (Math.abs((mapUser.get(k) || 0) - v) > 1e-9) return false;
  }
  return true;
}

/**
 * Verifies quotient and remainder for a polynomial division question
 */
export function checkDivisionAnswer(
  question: PolynomialDivisionQuestion,
  userQuotient: string,
  userRemainder: string
): { isCorrect: boolean; quotientCorrect: boolean; remainderCorrect: boolean } {
  const quotientCorrect = arePolynomialsEqual(
    userQuotient,
    question.expectedQuotient,
    question.variable
  );
  const remainderCorrect = arePolynomialsEqual(
    userRemainder,
    question.expectedRemainder,
    question.variable
  );

  return {
    isCorrect: quotientCorrect && remainderCorrect,
    quotientCorrect,
    remainderCorrect,
  };
}

/**
 * Load questions for an exercise.
 * For Exercise 1, returns the verified Q1–Q3 questions merged with saved student progress.
 * If question was not submitted, answers and solutions remain strictly unrevealed.
 */
export const getPolynomialsQuestions = (exerciseId: string): (PolynomialQuestion | PolynomialDivisionQuestion)[] => {
  try {
    const raw = localStorage.getItem(`${STORAGE_KEY_PREFIX}${exerciseId}`);
    const parsed: unknown = raw ? JSON.parse(raw) : [];
    const savedList: any[] = Array.isArray(parsed)
      ? parsed.filter((item) => item && typeof item === 'object' && typeof item.id === 'string')
      : [];

    // For Exercise 1, return the 3 verified textbook questions hydrated with saved student progress
    if (exerciseId === 'cgbse-g10-math-c1-ex1') {
      return VERIFIED_EXERCISE_1_QUESTIONS.map((verified) => {
        const saved = savedList.find((s) => s.id === verified.id || s.questionNumber === verified.questionNumber);
        if (saved && saved.isSubmitted) {
          return {
            ...verified,
            userQuotient: saved.userQuotient ?? '',
            userRemainder: saved.userRemainder ?? '',
            isSubmitted: Boolean(saved.isSubmitted),
            isCorrect: Boolean(saved.isCorrect),
            quotientCorrect: Boolean(saved.quotientCorrect),
            remainderCorrect: Boolean(saved.remainderCorrect),
            solutionRevealed: Boolean(saved.solutionRevealed),
            attemptsCount: saved.attemptsCount ?? (saved.isSubmitted ? 1 : 0),
            firstAttemptCorrect: saved.firstAttemptCorrect,
            completed: Boolean(saved.completed || saved.isCorrect),
            notes: saved.notes || '',
          };
        }
        // Unsubmitted state: ensure answers/solutions are strictly hidden
        return {
          ...verified,
          userQuotient: '',
          userRemainder: '',
          isSubmitted: false,
          isCorrect: false,
          quotientCorrect: false,
          remainderCorrect: false,
          solutionRevealed: Boolean(saved?.solutionRevealed),
          completed: false,
          attemptsCount: saved?.attemptsCount ?? 0,
          firstAttemptCorrect: saved?.firstAttemptCorrect,
          notes: saved?.notes || '',
        };
      });
    }

    if (savedList && savedList.length > 0) {
      return savedList;
    }
  } catch (err) {
    console.error('Failed to parse polynomials questions from storage:', err);
  }

  if (exerciseId === 'cgbse-g10-math-c1-ex1') {
    return [...VERIFIED_EXERCISE_1_QUESTIONS];
  }

  return [];
};

export const savePolynomialsQuestions = (
  exerciseId: string,
  questions: (PolynomialQuestion | PolynomialDivisionQuestion)[]
): void => {
  try {
    localStorage.setItem(`${STORAGE_KEY_PREFIX}${exerciseId}`, JSON.stringify(questions));
  } catch (err) {
    console.error('Failed to save polynomials questions to storage:', err);
  }
};

/**
 * Record a student attempt on a division question without duplicating records.
 */
export const submitDivisionAttempt = (
  exerciseId: string,
  questionId: string,
  userQuotient: string,
  userRemainder: string
): PolynomialDivisionQuestion[] => {
  const current = getPolynomialsQuestions(exerciseId) as PolynomialDivisionQuestion[];
  const updated = current.map((q) => {
    if (q.id === questionId) {
      const evaluation = checkDivisionAnswer(q, userQuotient, userRemainder);
      const prevAttempts = q.attemptsCount || 0;
      const isFirstAttempt = prevAttempts === 0;

      return {
        ...q,
        userQuotient,
        userRemainder,
        isSubmitted: true,
        isCorrect: evaluation.isCorrect,
        quotientCorrect: evaluation.quotientCorrect,
        remainderCorrect: evaluation.remainderCorrect,
        attemptsCount: prevAttempts + 1,
        firstAttemptCorrect: isFirstAttempt ? evaluation.isCorrect : q.firstAttemptCorrect,
        completed: evaluation.isCorrect || q.completed,
      };
    }
    return q;
  });

  savePolynomialsQuestions(exerciseId, updated);
  return updated;
};

/**
 * Reset submission for retry without duplicating question records or erasing initial attempt stats.
 * Completely resets submission and solution reveal so the answer is hidden again.
 */
export const resetDivisionAttempt = (
  exerciseId: string,
  questionId: string
): PolynomialDivisionQuestion[] => {
  const current = getPolynomialsQuestions(exerciseId) as PolynomialDivisionQuestion[];
  const updated = current.map((q) => {
    if (q.id === questionId) {
      return {
        ...q,
        userQuotient: '',
        userRemainder: '',
        isSubmitted: false,
        isCorrect: false,
        quotientCorrect: false,
        remainderCorrect: false,
        solutionRevealed: false,
        completed: false,
        // Keep previous attempt count and first attempt stats intact
      };
    }
    return q;
  });

  savePolynomialsQuestions(exerciseId, updated);
  return updated;
};

/**
 * Explicitly reveal the verified solution for a division question.
 * Does NOT mark question as submitted or correct.
 */
export const revealDivisionSolution = (
  exerciseId: string,
  questionId: string
): PolynomialDivisionQuestion[] => {
  const current = getPolynomialsQuestions(exerciseId) as PolynomialDivisionQuestion[];
  const updated = current.map((q) => {
    if (q.id === questionId) {
      return {
        ...q,
        solutionRevealed: true,
      };
    }
    return q;
  });

  savePolynomialsQuestions(exerciseId, updated);
  return updated;
};

/**
 * Explicitly hide the revealed solution for a division question.
 */
export const hideDivisionSolution = (
  exerciseId: string,
  questionId: string
): PolynomialDivisionQuestion[] => {
  const current = getPolynomialsQuestions(exerciseId) as PolynomialDivisionQuestion[];
  const updated = current.map((q) => {
    if (q.id === questionId) {
      return {
        ...q,
        solutionRevealed: false,
      };
    }
    return q;
  });

  savePolynomialsQuestions(exerciseId, updated);
  return updated;
};

function generateStableQuestionId(exerciseId: string): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return `${exerciseId}-${crypto.randomUUID()}`;
  }
  return `${exerciseId}-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}

/**
 * Adds questions in an incremental batch of three (3) for subsequent exercises.
 */
export const addQuestionsBatch = (
  exerciseId: string,
  customTexts?: [string, string, string] | string[]
): PolynomialQuestion[] => {
  const current = getPolynomialsQuestions(exerciseId);
  const nextBatchNumber = Math.floor(current.length / 3) + 1;
  const currentCount = current.length;
  const createdAt = new Date().toISOString();

  const newQuestions: PolynomialQuestion[] = [0, 1, 2].map((offset) => ({
    id: generateStableQuestionId(exerciseId),
    exerciseId,
    batchNumber: nextBatchNumber,
    questionNumber: currentCount + offset + 1,
    questionText: customTexts?.[offset]?.trim() || '',
    notes: '',
    completed: false,
    createdAt,
  }));

  const updated = [...current, ...newQuestions];
  savePolynomialsQuestions(exerciseId, updated);
  return updated;
};

export const updatePolynomialQuestion = (
  exerciseId: string,
  questionId: string,
  text: string,
  notes?: string
): PolynomialQuestion[] => {
  const current = getPolynomialsQuestions(exerciseId);
  const updated = current.map((q) =>
    q.id === questionId
      ? { ...q, questionText: text, notes: notes !== undefined ? notes : q.notes }
      : q
  );
  savePolynomialsQuestions(exerciseId, updated);
  return updated;
};

export const togglePolynomialQuestionStatus = (
  exerciseId: string,
  questionId: string
): PolynomialQuestion[] => {
  const current = getPolynomialsQuestions(exerciseId);
  const updated = current.map((q) =>
    q.id === questionId ? { ...q, completed: !q.completed } : q
  );
  savePolynomialsQuestions(exerciseId, updated);
  return updated;
};

export const removeQuestionsBatch = (
  exerciseId: string,
  batchNumber: number
): PolynomialQuestion[] => {
  const current = getPolynomialsQuestions(exerciseId);
  const filtered = current.filter((q) => q.batchNumber !== batchNumber);
  const reindexed = filtered.map((q, idx) => ({
    ...q,
    questionNumber: idx + 1,
    batchNumber: Math.floor(idx / 3) + 1,
  }));
  savePolynomialsQuestions(exerciseId, reindexed);
  return reindexed;
};

export const clearExerciseQuestions = (exerciseId: string): void => {
  try {
    localStorage.removeItem(`${STORAGE_KEY_PREFIX}${exerciseId}`);
  } catch (err) {
    console.error('Failed to clear exercise questions:', err);
  }
};
