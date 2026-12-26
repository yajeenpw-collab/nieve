/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {
  evaluateExerciseQuestion,
  InteractiveExerciseQuestion,
} from '../data/cgbseClass10MathPolynomialsData';
import { ExerciseAttemptInput } from './mathEquivalence';

function hydrateSingleQuestion(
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
    case 'dual-input':
      return {
        ...verified,
        ...baseProgress,
        userValueA: typeof saved.userValueA === 'string' ? saved.userValueA : '',
        userValueB: typeof saved.userValueB === 'string' ? saved.userValueB : '',
        fieldACorrect: Boolean(saved.fieldACorrect),
        fieldBCorrect: Boolean(saved.fieldBCorrect),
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

export function getModuleExerciseQuestions(
  storageKeyPrefix: string,
  exerciseId: string,
  verifiedList: InteractiveExerciseQuestion[]
): InteractiveExerciseQuestion[] {
  try {
    const raw = localStorage.getItem(`${storageKeyPrefix}${exerciseId}`);
    const parsed: unknown = raw ? JSON.parse(raw) : [];
    const savedList: Record<string, any>[] = Array.isArray(parsed)
      ? parsed.filter((item) => item && typeof item === 'object' && typeof item.id === 'string')
      : [];

    return verifiedList.map((verified) => {
      const saved = savedList.find(
        (s) => s.id === verified.id || s.questionNumber === verified.questionNumber
      );
      return hydrateSingleQuestion(verified, saved);
    });
  } catch (err) {
    console.error('Failed to parse exercise questions from storage:', err);
    return verifiedList.map((q) => ({ ...q }));
  }
}

function saveModuleExerciseQuestions(
  storageKeyPrefix: string,
  exerciseId: string,
  questions: InteractiveExerciseQuestion[]
): void {
  try {
    localStorage.setItem(`${storageKeyPrefix}${exerciseId}`, JSON.stringify(questions));
  } catch (err) {
    console.error('Failed to save exercise questions to storage:', err);
  }
}

export function submitModuleExerciseAttempt(
  storageKeyPrefix: string,
  exerciseId: string,
  verifiedList: InteractiveExerciseQuestion[],
  questionId: string,
  attempt: ExerciseAttemptInput
): InteractiveExerciseQuestion[] {
  const current = getModuleExerciseQuestions(storageKeyPrefix, exerciseId, verifiedList);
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
      case 'dual-input':
        return {
          ...q,
          ...sharedUpdate,
          userValueA: attempt.questionType === 'dual-input' ? attempt.valueA : '',
          userValueB: attempt.questionType === 'dual-input' ? attempt.valueB : '',
          fieldACorrect: Boolean(evaluation.fieldACorrect),
          fieldBCorrect: Boolean(evaluation.fieldBCorrect),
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

  saveModuleExerciseQuestions(storageKeyPrefix, exerciseId, updated);
  return updated;
}

export function resetModuleExerciseAttempt(
  storageKeyPrefix: string,
  exerciseId: string,
  verifiedList: InteractiveExerciseQuestion[],
  questionId: string
): InteractiveExerciseQuestion[] {
  const current = getModuleExerciseQuestions(storageKeyPrefix, exerciseId, verifiedList);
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
      case 'dual-input':
        return {
          ...q,
          ...sharedReset,
          userValueA: '',
          userValueB: '',
          fieldACorrect: false,
          fieldBCorrect: false,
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

  saveModuleExerciseQuestions(storageKeyPrefix, exerciseId, updated);
  return updated;
}

export function revealModuleExerciseSolution(
  storageKeyPrefix: string,
  exerciseId: string,
  verifiedList: InteractiveExerciseQuestion[],
  questionId: string
): InteractiveExerciseQuestion[] {
  const current = getModuleExerciseQuestions(storageKeyPrefix, exerciseId, verifiedList);
  const updated = current.map((q) =>
    q.id === questionId ? { ...q, solutionRevealed: true } : q
  );
  saveModuleExerciseQuestions(storageKeyPrefix, exerciseId, updated);
  return updated;
}

export function hideModuleExerciseSolution(
  storageKeyPrefix: string,
  exerciseId: string,
  verifiedList: InteractiveExerciseQuestion[],
  questionId: string
): InteractiveExerciseQuestion[] {
  const current = getModuleExerciseQuestions(storageKeyPrefix, exerciseId, verifiedList);
  const updated = current.map((q) =>
    q.id === questionId ? { ...q, solutionRevealed: false } : q
  );
  saveModuleExerciseQuestions(storageKeyPrefix, exerciseId, updated);
  return updated;
}
