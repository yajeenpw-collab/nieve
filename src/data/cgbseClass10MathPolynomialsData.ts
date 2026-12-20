/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {
  areAlgebraicExpressionsEqual,
  evaluateBooleanVerification,
  evaluateDivisionOrProof,
  evaluateExpressionAnswer,
  evaluateMcqAnswer,
  ExerciseAttemptInput,
  ExerciseEvaluationResult,
  normalizeAlgebraicExpression,
} from '../utils/mathEquivalence';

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
  // Shared student interaction state
  isSubmitted?: boolean;
  isCorrect?: boolean;
  solutionRevealed?: boolean;
  attemptsCount?: number;
  firstAttemptCorrect?: boolean;
}

export interface DivisionExerciseQuestion extends PolynomialQuestion {
  questionType: 'division';
  dividend: string;
  divisor: string;
  variable: string;
  variableLabel?: string;
  standardFormNote?: string;
  quotientPlaceholder?: string;
  remainderPlaceholder?: string;
  expectedQuotient: string;
  expectedRemainder: string;
  textbookWorking: string;
  steps: DivisionStep[];
  userQuotient?: string;
  userRemainder?: string;
  quotientCorrect?: boolean;
  remainderCorrect?: boolean;
}

export interface GivenValueItem {
  label: string;
  value: string;
  tone?: 'blue' | 'indigo' | 'emerald' | 'amber';
}

export interface ExpressionExerciseQuestion extends PolynomialQuestion {
  questionType: 'expression';
  givenItems: GivenValueItem[];
  answerLabel: string;
  answerPlaceholder: string;
  expectedAnswer: string;
  unitSuffix?: string;
  formulaHeading: string;
  solutionWorking: string;
  steps: DivisionStep[];
  diagram?: 'line-segment-midpoint';
  userAnswer?: string;
  answerCorrect?: boolean;
}

export interface ProveDivisionExerciseQuestion extends PolynomialQuestion {
  questionType: 'prove-division';
  dividend: string;
  divisor: string;
  variable: string;
  variableLabel?: string;
  quotientPlaceholder?: string;
  remainderPlaceholder?: string;
  proofGoal: string;
  proofConclusion: string;
  expectedQuotient: string;
  expectedRemainder: string;
  textbookWorking: string;
  steps: DivisionStep[];
  userQuotient?: string;
  userRemainder?: string;
  quotientCorrect?: boolean;
  remainderCorrect?: boolean;
}

export interface VerifyBooleanExerciseQuestion extends PolynomialQuestion {
  questionType: 'verify-boolean';
  dividend: string;
  divisor: string;
  variable: string;
  booleanPrompt: string;
  yesLabel: string;
  noLabel: string;
  expectedChoice: 'yes' | 'no';
  expectedQuotient: string;
  expectedRemainder: string;
  remainderPlaceholder?: string;
  textbookWorking: string;
  conclusionText: string;
  steps: DivisionStep[];
  userChoice?: 'yes' | 'no' | null;
  userRemainder?: string;
  choiceCorrect?: boolean;
  remainderCorrect?: boolean;
}

export interface McqOption {
  id: string;
  label: string;
  text: string;
}

export interface McqExerciseQuestion extends PolynomialQuestion {
  questionType: 'mcq';
  options: McqOption[];
  correctOptionId: string;
  explanation: string;
  steps?: DivisionStep[];
  selectedOptionId?: string | null;
  choiceCorrect?: boolean;
}

export type InteractiveExerciseQuestion =
  | DivisionExerciseQuestion
  | ExpressionExerciseQuestion
  | ProveDivisionExerciseQuestion
  | VerifyBooleanExerciseQuestion
  | McqExerciseQuestion;

/**
 * Backwards-compatible alias for existing imports.
 */
export type PolynomialDivisionQuestion = DivisionExerciseQuestion;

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
export const VERIFIED_EXERCISE_1_QUESTIONS: InteractiveExerciseQuestion[] = [
  {
    id: 'cgbse-g10-math-c1-ex1-q1',
    exerciseId: 'cgbse-g10-math-c1-ex1',
    batchNumber: 1,
    questionNumber: 1,
    questionType: 'division',
    questionText: 'Divide the polynomial x² − x + 1 by x + 1 and find the quotient and remainder.',
    dividend: 'x² − x + 1',
    divisor: 'x + 1',
    variable: 'x',
    quotientPlaceholder: 'e.g., x - 2',
    remainderPlaceholder: 'e.g., 3',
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
    questionType: 'division',
    questionText: 'Divide the polynomial 6x² − 5x + 1 by 2x − 1 and find the quotient and remainder.',
    dividend: '6x² − 5x + 1',
    divisor: '2x − 1',
    variable: 'x',
    quotientPlaceholder: 'e.g., x - 2',
    remainderPlaceholder: 'e.g., 0',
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
    questionType: 'division',
    questionText: 'Divide the polynomial 2y³ + 4y² + 3y + 1 by y + 1 and find the quotient and remainder.',
    dividend: '2y³ + 4y² + 3y + 1',
    divisor: 'y + 1',
    variable: 'y',
    quotientPlaceholder: 'e.g., y² + 2y',
    remainderPlaceholder: 'e.g., 0',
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

/**
 * Normalizes mathematical expressions for comparison (delegates to multivariate engine).
 */
export function normalizeMathExpression(expr: string): string {
  return normalizeAlgebraicExpression(expr);
}

/**
 * Checks mathematical equivalence of two algebraic expressions (univariate or multivariate).
 */
export function arePolynomialsEqual(
  user: string,
  expected: string,
  _variable?: string
): boolean {
  return areAlgebraicExpressionsEqual(user, expected);
}

/**
 * Verifies quotient and remainder for a division or prove-division question.
 */
export function checkDivisionAnswer(
  question: Pick<DivisionExerciseQuestion, 'expectedQuotient' | 'expectedRemainder'>,
  userQuotient: string,
  userRemainder: string
): { isCorrect: boolean; quotientCorrect: boolean; remainderCorrect: boolean } {
  const res = evaluateDivisionOrProof(
    question.expectedQuotient,
    question.expectedRemainder,
    userQuotient,
    userRemainder
  );
  return {
    isCorrect: res.isCorrect,
    quotientCorrect: Boolean(res.quotientCorrect),
    remainderCorrect: Boolean(res.remainderCorrect),
  };
}

/**
 * Evaluates a student's submission against any InteractiveExerciseQuestion type.
 */
export function evaluateExerciseQuestion(
  question: InteractiveExerciseQuestion,
  attempt: ExerciseAttemptInput
): ExerciseEvaluationResult {
  switch (question.questionType) {
    case 'division':
    case 'prove-division':
      if (attempt.questionType === 'division' || attempt.questionType === 'prove-division') {
        return evaluateDivisionOrProof(
          question.expectedQuotient,
          question.expectedRemainder,
          attempt.quotient,
          attempt.remainder
        );
      }
      return { isCorrect: false, quotientCorrect: false, remainderCorrect: false };

    case 'expression':
      if (attempt.questionType === 'expression') {
        return evaluateExpressionAnswer(
          question.expectedAnswer,
          attempt.answer,
          question.unitSuffix
        );
      }
      return { isCorrect: false, answerCorrect: false };

    case 'verify-boolean':
      if (attempt.questionType === 'verify-boolean') {
        return evaluateBooleanVerification(
          question.expectedChoice,
          question.expectedRemainder,
          attempt.choice,
          attempt.remainder
        );
      }
      return { isCorrect: false, choiceCorrect: false, remainderCorrect: false };

    case 'mcq':
      if (attempt.questionType === 'mcq') {
        return evaluateMcqAnswer(question.correctOptionId, attempt.selectedOptionId);
      }
      return { isCorrect: false, choiceCorrect: false };
  }
}

/**
 * Hydrates a verified question with any saved student state from localStorage.
 */
function hydrateVerifiedQuestion(
  verified: InteractiveExerciseQuestion,
  saved: Record<string, any> | undefined
): InteractiveExerciseQuestion {
  const baseProgress = {
    isSubmitted: Boolean(saved?.isSubmitted),
    isCorrect: Boolean(saved?.isSubmitted && saved?.isCorrect),
    solutionRevealed: Boolean(saved?.solutionRevealed),
    attemptsCount:
      typeof saved?.attemptsCount === 'number'
        ? saved.attemptsCount
        : saved?.isSubmitted
        ? 1
        : 0,
    firstAttemptCorrect:
      typeof saved?.firstAttemptCorrect === 'boolean' ? saved.firstAttemptCorrect : undefined,
    completed: Boolean(saved?.isSubmitted && (saved?.completed || saved?.isCorrect)),
    notes: typeof saved?.notes === 'string' ? saved.notes : '',
  };

  if (!saved?.isSubmitted) {
    return {
      ...verified,
      ...baseProgress,
      isSubmitted: false,
      isCorrect: false,
      completed: false,
    };
  }

  switch (verified.questionType) {
    case 'division':
    case 'prove-division':
      return {
        ...verified,
        ...baseProgress,
        userQuotient: typeof saved.userQuotient === 'string' ? saved.userQuotient : '',
        userRemainder: typeof saved.userRemainder === 'string' ? saved.userRemainder : '',
        quotientCorrect: Boolean(saved.quotientCorrect),
        remainderCorrect: Boolean(saved.remainderCorrect),
      };

    case 'expression':
      return {
        ...verified,
        ...baseProgress,
        userAnswer: typeof saved.userAnswer === 'string' ? saved.userAnswer : '',
        answerCorrect: Boolean(saved.answerCorrect),
      };

    case 'verify-boolean':
      return {
        ...verified,
        ...baseProgress,
        userChoice:
          saved.userChoice === 'yes' || saved.userChoice === 'no' ? saved.userChoice : null,
        userRemainder: typeof saved.userRemainder === 'string' ? saved.userRemainder : '',
        choiceCorrect: Boolean(saved.choiceCorrect),
        remainderCorrect: Boolean(saved.remainderCorrect),
      };

    case 'mcq':
      return {
        ...verified,
        ...baseProgress,
        selectedOptionId:
          typeof saved.selectedOptionId === 'string' ? saved.selectedOptionId : null,
        choiceCorrect: Boolean(saved.choiceCorrect),
      };
  }
}

/**
 * Load questions for an exercise.
 * For Exercise 1, returns the verified Q1–Q3 questions merged with saved student progress.
 * If a question was not submitted, answers and solutions remain strictly unrevealed.
 */
export const getPolynomialsQuestions = (
  exerciseId: string
): (PolynomialQuestion | InteractiveExerciseQuestion)[] => {
  try {
    const raw = localStorage.getItem(`${STORAGE_KEY_PREFIX}${exerciseId}`);
    const parsed: unknown = raw ? JSON.parse(raw) : [];
    const savedList: Record<string, any>[] = Array.isArray(parsed)
      ? parsed.filter((item) => item && typeof item === 'object' && typeof item.id === 'string')
      : [];

    if (exerciseId === 'cgbse-g10-math-c1-ex1') {
      return VERIFIED_EXERCISE_1_QUESTIONS.map((verified) => {
        const saved = savedList.find(
          (s) => s.id === verified.id || s.questionNumber === verified.questionNumber
        );
        return hydrateVerifiedQuestion(verified, saved);
      });
    }

    if (savedList.length > 0) {
      return savedList as PolynomialQuestion[];
    }
  } catch (err) {
    console.error('Failed to parse polynomials questions from storage:', err);
  }

  if (exerciseId === 'cgbse-g10-math-c1-ex1') {
    return VERIFIED_EXERCISE_1_QUESTIONS.map((q) => ({ ...q }));
  }

  return [];
};

export const savePolynomialsQuestions = (
  exerciseId: string,
  questions: (PolynomialQuestion | InteractiveExerciseQuestion)[]
): void => {
  try {
    localStorage.setItem(`${STORAGE_KEY_PREFIX}${exerciseId}`, JSON.stringify(questions));
  } catch (err) {
    console.error('Failed to save polynomials questions to storage:', err);
  }
};

/**
 * Records a student submission for any interactive question type and persists progress.
 */
export const submitExerciseAttempt = (
  exerciseId: string,
  questionId: string,
  attempt: ExerciseAttemptInput
): InteractiveExerciseQuestion[] => {
  const current = getPolynomialsQuestions(exerciseId) as InteractiveExerciseQuestion[];
  const updated = current.map((q) => {
    if (q.id !== questionId) return q;

    const evaluation = evaluateExerciseQuestion(q, attempt);
    const prevAttempts = q.attemptsCount || 0;
    const isFirstAttempt = prevAttempts === 0;
    const sharedUpdate = {
      isSubmitted: true,
      isCorrect: evaluation.isCorrect,
      attemptsCount: prevAttempts + 1,
      firstAttemptCorrect: isFirstAttempt ? evaluation.isCorrect : q.firstAttemptCorrect,
      completed: evaluation.isCorrect || q.completed,
    };

    switch (q.questionType) {
      case 'division':
      case 'prove-division':
        return {
          ...q,
          ...sharedUpdate,
          userQuotient:
            attempt.questionType === 'division' || attempt.questionType === 'prove-division'
              ? attempt.quotient
              : '',
          userRemainder:
            attempt.questionType === 'division' || attempt.questionType === 'prove-division'
              ? attempt.remainder
              : '',
          quotientCorrect: Boolean(evaluation.quotientCorrect),
          remainderCorrect: Boolean(evaluation.remainderCorrect),
        };

      case 'expression':
        return {
          ...q,
          ...sharedUpdate,
          userAnswer: attempt.questionType === 'expression' ? attempt.answer : '',
          answerCorrect: Boolean(evaluation.answerCorrect),
        };

      case 'verify-boolean':
        return {
          ...q,
          ...sharedUpdate,
          userChoice: attempt.questionType === 'verify-boolean' ? attempt.choice : null,
          userRemainder: attempt.questionType === 'verify-boolean' ? attempt.remainder : '',
          choiceCorrect: Boolean(evaluation.choiceCorrect),
          remainderCorrect: Boolean(evaluation.remainderCorrect),
        };

      case 'mcq':
        return {
          ...q,
          ...sharedUpdate,
          selectedOptionId: attempt.questionType === 'mcq' ? attempt.selectedOptionId : null,
          choiceCorrect: Boolean(evaluation.choiceCorrect),
        };
    }
  });

  savePolynomialsQuestions(exerciseId, updated);
  return updated;
};

/**
 * Resets a student's submission on any interactive question for retry.
 */
export const resetExerciseAttempt = (
  exerciseId: string,
  questionId: string
): InteractiveExerciseQuestion[] => {
  const current = getPolynomialsQuestions(exerciseId) as InteractiveExerciseQuestion[];
  const updated = current.map((q) => {
    if (q.id !== questionId) return q;

    const sharedReset = {
      isSubmitted: false,
      isCorrect: false,
      solutionRevealed: false,
      completed: false,
    };

    switch (q.questionType) {
      case 'division':
      case 'prove-division':
        return {
          ...q,
          ...sharedReset,
          userQuotient: '',
          userRemainder: '',
          quotientCorrect: false,
          remainderCorrect: false,
        };
      case 'expression':
        return {
          ...q,
          ...sharedReset,
          userAnswer: '',
          answerCorrect: false,
        };
      case 'verify-boolean':
        return {
          ...q,
          ...sharedReset,
          userChoice: null,
          userRemainder: '',
          choiceCorrect: false,
          remainderCorrect: false,
        };
      case 'mcq':
        return {
          ...q,
          ...sharedReset,
          selectedOptionId: null,
          choiceCorrect: false,
        };
    }
  });

  savePolynomialsQuestions(exerciseId, updated);
  return updated;
};

export const revealExerciseSolution = (
  exerciseId: string,
  questionId: string
): InteractiveExerciseQuestion[] => {
  const current = getPolynomialsQuestions(exerciseId) as InteractiveExerciseQuestion[];
  const updated = current.map((q) =>
    q.id === questionId ? { ...q, solutionRevealed: true } : q
  );
  savePolynomialsQuestions(exerciseId, updated);
  return updated;
};

export const hideExerciseSolution = (
  exerciseId: string,
  questionId: string
): InteractiveExerciseQuestion[] => {
  const current = getPolynomialsQuestions(exerciseId) as InteractiveExerciseQuestion[];
  const updated = current.map((q) =>
    q.id === questionId ? { ...q, solutionRevealed: false } : q
  );
  savePolynomialsQuestions(exerciseId, updated);
  return updated;
};

// Backwards-compatible division helpers preserved for existing callers and tests
export const submitDivisionAttempt = (
  exerciseId: string,
  questionId: string,
  userQuotient: string,
  userRemainder: string
): InteractiveExerciseQuestion[] =>
  submitExerciseAttempt(exerciseId, questionId, {
    questionType: 'division',
    quotient: userQuotient,
    remainder: userRemainder,
  });

export const resetDivisionAttempt = (
  exerciseId: string,
  questionId: string
): InteractiveExerciseQuestion[] => resetExerciseAttempt(exerciseId, questionId);

export const revealDivisionSolution = (
  exerciseId: string,
  questionId: string
): InteractiveExerciseQuestion[] => revealExerciseSolution(exerciseId, questionId);

export const hideDivisionSolution = (
  exerciseId: string,
  questionId: string
): InteractiveExerciseQuestion[] => hideExerciseSolution(exerciseId, questionId);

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
