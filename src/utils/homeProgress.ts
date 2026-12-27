import { BoardType } from '../context/UserPreferencesContext';
import { Chapter, Grade, Subject, Topic } from '../types/academic';
import {
  getPolynomialsQuestions,
  InteractiveExerciseQuestion,
  POLYNOMIALS_CHAPTER_ID,
  POLYNOMIALS_EXERCISES,
} from '../data/cgbseClass10MathPolynomialsData';
import { cgbseClass10Subjects } from '../data/cgbseClass10Data';
import { isSubjectContentReady } from './contentReadiness';

export interface ExerciseProgressSummary {
  exerciseId: string;
  chapterName: string;
  exerciseTitle: string;
  subjectName: string;
  solvedCount: number;
  attemptedCount: number;
  totalQuestions: number;
  hasStarted: boolean;
  isComplete: boolean;
}

export const CGBSE_CLASS_10_GRADE: Grade = {
  id: 'cgbse-g10',
  name: 'Class 10',
  description: 'Secondary board examination year',
  level: 10,
  group: 'secondary',
};

/**
 * Returns true only for subjects that have authored live chapters/exercises under the active board.
 * Strictly isolated by board via the shared content-readiness registry.
 */
export function hasLiveSubjectContent(subjectId: string, board: BoardType): boolean {
  return isSubjectContentReady(subjectId, board);
}

/**
 * Reads real persisted Polynomials exercise progress from localStorage.
 * Returns null if the active board/class is not CGBSE Class 10 or if localStorage is unavailable.
 */
export function getRealExerciseProgress(
  board: BoardType,
  myClass: Grade | null,
  exerciseId: string,
  exerciseTitle: string
): ExerciseProgressSummary | null {
  if (board !== 'cgbse' || myClass?.id !== 'cgbse-g10') {
    return null;
  }

  let questions: InteractiveExerciseQuestion[] = [];
  try {
    questions = getPolynomialsQuestions(exerciseId) as InteractiveExerciseQuestion[];
  } catch {
    return null;
  }

  const totalQuestions = questions.length;
  const solvedCount = questions.filter((q) => Boolean(q.isSubmitted && q.isCorrect)).length;
  const attemptedCount = questions.filter(
    (q) => Boolean(q.isSubmitted || (q.attemptsCount && q.attemptsCount > 0))
  ).length;

  return {
    exerciseId,
    subjectName: 'Mathematics',
    chapterName: 'Polynomials',
    exerciseTitle,
    solvedCount,
    attemptedCount,
    totalQuestions,
    hasStarted: attemptedCount > 0,
    isComplete: totalQuestions > 0 && solvedCount === totalQuestions,
  };
}

/**
 * Reads real persisted Polynomials Exercise 1 progress from localStorage.
 * Returns null if the active board/class is not CGBSE Class 10 or if localStorage is unavailable.
 */
export function getRealExercise1Progress(
  board: BoardType,
  myClass: Grade | null
): ExerciseProgressSummary | null {
  return getRealExerciseProgress(board, myClass, 'cgbse-g10-math-c1-ex1', 'Exercise 1');
}

/**
 * Reads real persisted Polynomials Exercise 2 progress from localStorage.
 * Returns null if the active board/class is not CGBSE Class 10 or if localStorage is unavailable.
 */
export function getRealExercise2Progress(
  board: BoardType,
  myClass: Grade | null
): ExerciseProgressSummary | null {
  return getRealExerciseProgress(board, myClass, 'cgbse-g10-math-c1-ex2', 'Exercise 2');
}

/**
 * Reads real persisted Polynomials Exercise 3 progress from localStorage.
 * Returns null if the active board/class is not CGBSE Class 10 or if localStorage is unavailable.
 */
export function getRealExercise3Progress(
  board: BoardType,
  myClass: Grade | null
): ExerciseProgressSummary | null {
  return getRealExerciseProgress(board, myClass, 'cgbse-g10-math-c1-ex3', 'Exercise 3');
}

/**
 * Reads real persisted Polynomials Exercise 4 progress from localStorage.
 * Returns null if the active board/class is not CGBSE Class 10 or if localStorage is unavailable.
 */
export function getRealExercise4Progress(
  board: BoardType,
  myClass: Grade | null
): ExerciseProgressSummary | null {
  return getRealExerciseProgress(board, myClass, 'cgbse-g10-math-c1-ex4', 'Exercise 4');
}

function getRealLinearEqExerciseProgress(
  board: BoardType,
  myClass: Grade | null,
  exerciseId: string,
  exerciseTitle: string,
  totalQuestions: number
): ExerciseProgressSummary | null {
  if (board !== 'cgbse' || myClass?.id !== 'cgbse-g10') {
    return null;
  }

  let savedList: Record<string, unknown>[] = [];
  try {
    const raw = localStorage.getItem(
      `nieve_cgbse_g10_math_linear_eq_questions_${exerciseId}`
    );
    const parsed: unknown = raw ? JSON.parse(raw) : [];
    if (Array.isArray(parsed)) {
      savedList = parsed.filter(
        (item): item is Record<string, unknown> =>
          Boolean(
            item &&
              typeof item === 'object' &&
              typeof (item as Record<string, unknown>).id === 'string'
          )
      );
    }
  } catch {
    return null;
  }

  const solvedCount = savedList.filter(
    (q) => Boolean(q.isSubmitted && q.isCorrect)
  ).length;
  const attemptedCount = savedList.filter(
    (q) => Boolean(q.isSubmitted || (typeof q.attemptsCount === 'number' && q.attemptsCount > 0))
  ).length;

  return {
    exerciseId,
    subjectName: 'Mathematics',
    chapterName: 'Linear Equations in Two Variables',
    exerciseTitle,
    solvedCount,
    attemptedCount,
    totalQuestions,
    hasStarted: attemptedCount > 0,
    isComplete: solvedCount >= totalQuestions,
  };
}

/**
 * Reads real persisted Chapter 2 (Linear Equations in Two Variables) Exercise 1 progress
 * directly from its dedicated localStorage key without eagerly importing the chapter module.
 */
export function getRealLinearEqEx1Progress(
  board: BoardType,
  myClass: Grade | null
): ExerciseProgressSummary | null {
  return getRealLinearEqExerciseProgress(
    board,
    myClass,
    'cgbse-g10-math-c2-ex1',
    'Exercise 1',
    9
  );
}

/**
 * Reads real persisted Chapter 2 (Linear Equations in Two Variables) Exercise 2 progress
 * directly from its dedicated localStorage key without eagerly importing the chapter module.
 */
export function getRealLinearEqEx2Progress(
  board: BoardType,
  myClass: Grade | null
): ExerciseProgressSummary | null {
  return getRealLinearEqExerciseProgress(
    board,
    myClass,
    'cgbse-g10-math-c2-ex2',
    'Exercise 2',
    28
  );
}

/**
 * Reads real persisted Chapter 2 (Linear Equations in Two Variables) Exercise 3 progress
 * directly from its dedicated localStorage key without eagerly importing the chapter module.
 */
export function getRealLinearEqEx3Progress(
  board: BoardType,
  myClass: Grade | null
): ExerciseProgressSummary | null {
  return getRealLinearEqExerciseProgress(
    board,
    myClass,
    'cgbse-g10-math-c2-ex3',
    'Exercise 3',
    16
  );
}

function getRealQuadraticEqExerciseProgress(
  board: BoardType,
  myClass: Grade | null,
  exerciseId: string,
  exerciseTitle: string,
  totalQuestions: number
): ExerciseProgressSummary | null {
  if (board !== 'cgbse' || myClass?.id !== 'cgbse-g10') {
    return null;
  }

  let savedList: Record<string, unknown>[] = [];
  try {
    const raw = localStorage.getItem(
      `nieve_cgbse_g10_math_quadratic_eq_questions_${exerciseId}`
    );
    const parsed: unknown = raw ? JSON.parse(raw) : [];
    if (Array.isArray(parsed)) {
      savedList = parsed.filter(
        (item): item is Record<string, unknown> =>
          Boolean(
            item &&
              typeof item === 'object' &&
              typeof (item as Record<string, unknown>).id === 'string'
          )
      );
    }
  } catch {
    return null;
  }

  const solvedCount = savedList.filter(
    (q) => Boolean(q.isSubmitted && q.isCorrect)
  ).length;
  const attemptedCount = savedList.filter(
    (q) => Boolean(q.isSubmitted || (typeof q.attemptsCount === 'number' && q.attemptsCount > 0))
  ).length;

  return {
    exerciseId,
    subjectName: 'Mathematics',
    chapterName: 'Quadratic Equations',
    exerciseTitle,
    solvedCount,
    attemptedCount,
    totalQuestions,
    hasStarted: attemptedCount > 0,
    isComplete: solvedCount >= totalQuestions,
  };
}

/**
 * Reads real persisted Chapter 3 (Quadratic Equations) Exercise 1 progress
 * directly from its dedicated localStorage key without eagerly importing the chapter module.
 */
export function getRealQuadraticEqEx1Progress(
  board: BoardType,
  myClass: Grade | null
): ExerciseProgressSummary | null {
  return getRealQuadraticEqExerciseProgress(
    board,
    myClass,
    'cgbse-g10-math-c3-ex1',
    'Exercise 1',
    10
  );
}

/**
 * Reads real persisted Chapter 3 (Quadratic Equations) Exercise 2 progress
 * directly from its dedicated localStorage key without eagerly importing the chapter module.
 */
export function getRealQuadraticEqEx2Progress(
  board: BoardType,
  myClass: Grade | null
): ExerciseProgressSummary | null {
  return getRealQuadraticEqExerciseProgress(
    board,
    myClass,
    'cgbse-g10-math-c3-ex2',
    'Exercise 2',
    21
  );
}

/**
 * Reads real persisted Chapter 3 (Quadratic Equations) Exercise 3 progress
 * directly from its dedicated localStorage key without eagerly importing the chapter module.
 */
export function getRealQuadraticEqEx3Progress(
  board: BoardType,
  myClass: Grade | null
): ExerciseProgressSummary | null {
  return getRealQuadraticEqExerciseProgress(
    board,
    myClass,
    'cgbse-g10-math-c3-ex3',
    'Exercise 3',
    17
  );
}

/**
 * Reads real persisted Chapter 3 (Quadratic Equations) Exercise 4 progress
 * directly from its dedicated localStorage key without eagerly importing the chapter module.
 */
export function getRealQuadraticEqEx4Progress(
  board: BoardType,
  myClass: Grade | null
): ExerciseProgressSummary | null {
  return getRealQuadraticEqExerciseProgress(
    board,
    myClass,
    'cgbse-g10-math-c3-ex4',
    'Exercise 4',
    25
  );
}

/**
 * Reads real persisted Chapter 3 (Quadratic Equations) Exercise 5 progress
 * directly from its dedicated localStorage key without eagerly importing the chapter module.
 */
export function getRealQuadraticEqEx5Progress(
  board: BoardType,
  myClass: Grade | null
): ExerciseProgressSummary | null {
  return getRealQuadraticEqExerciseProgress(
    board,
    myClass,
    'cgbse-g10-math-c3-ex5',
    'Exercise 5',
    19
  );
}

const ARITHMETIC_PROG_EX1_STORAGE_KEY =
  'nieve_cgbse_g10_math_arithmetic_prog_questions_cgbse-g10-math-c4-ex1';
const ARITHMETIC_PROG_EX2_STORAGE_KEY =
  'nieve_cgbse_g10_math_arithmetic_prog_questions_cgbse-g10-math-c4-ex2';
const LEGACY_EX2_MOVED_Q_PATTERN = /^cgbse-g10-math-c4-ex2-q([89]|1[0-9]|2[0-2])$/;

/**
 * Safely migrates any legacy Q8-Q22 entries saved under Chapter 4 Exercise 2
 * into Exercise 1 (without overwriting newer Exercise 1 records) and leaves
 * only Arithmetic Mean (AM-1 to AM-4) entries under Exercise 2.
 */
export function migrateLegacyArithmeticProgEx2Storage(): void {
  try {
    const rawEx2 = localStorage.getItem(ARITHMETIC_PROG_EX2_STORAGE_KEY);
    if (!rawEx2) return;

    const parsedEx2: unknown = JSON.parse(rawEx2);
    if (!Array.isArray(parsedEx2)) return;

    const movedEntries: Record<string, unknown>[] = [];
    const remainingEx2Entries: unknown[] = [];
    let hasMoved = false;

    for (const item of parsedEx2) {
      if (!item || typeof item !== 'object') continue;
      const record = item as Record<string, unknown>;
      const id = typeof record.id === 'string' ? record.id : '';
      const match = LEGACY_EX2_MOVED_Q_PATTERN.exec(id);
      if (match) {
        hasMoved = true;
        const qNum = Number(match[1]);
        movedEntries.push({
          ...record,
          id: `cgbse-g10-math-c4-ex1-q${qNum}`,
          exerciseId: 'cgbse-g10-math-c4-ex1',
          questionNumber: qNum + 4,
        });
      } else {
        remainingEx2Entries.push(record);
      }
    }

    if (!hasMoved) return;

    let ex1Entries: Record<string, unknown>[] = [];
    const rawEx1 = localStorage.getItem(ARITHMETIC_PROG_EX1_STORAGE_KEY);
    if (rawEx1) {
      const parsedEx1: unknown = JSON.parse(rawEx1);
      if (Array.isArray(parsedEx1)) {
        ex1Entries = parsedEx1.filter(
          (item): item is Record<string, unknown> =>
            Boolean(
              item &&
                typeof item === 'object' &&
                typeof (item as Record<string, unknown>).id === 'string'
            )
        );
      }
    }

    const existingEx1Ids = new Set(ex1Entries.map((item) => item.id as string));
    const mergedEx1 = [...ex1Entries];
    for (const moved of movedEntries) {
      if (!existingEx1Ids.has(moved.id as string)) {
        mergedEx1.push(moved);
        existingEx1Ids.add(moved.id as string);
      }
    }

    localStorage.setItem(ARITHMETIC_PROG_EX1_STORAGE_KEY, JSON.stringify(mergedEx1));
    localStorage.setItem(ARITHMETIC_PROG_EX2_STORAGE_KEY, JSON.stringify(remainingEx2Entries));
  } catch {
    // Ignore missing, unavailable, or corrupted localStorage entries safely.
  }
}

function getRealArithmeticProgExerciseProgress(
  board: BoardType,
  myClass: Grade | null,
  exerciseId: string,
  exerciseTitle: string,
  totalQuestions: number
): ExerciseProgressSummary | null {
  if (board !== 'cgbse' || myClass?.id !== 'cgbse-g10') {
    return null;
  }

  migrateLegacyArithmeticProgEx2Storage();

  let savedList: Record<string, unknown>[] = [];
  try {
    const raw = localStorage.getItem(
      `nieve_cgbse_g10_math_arithmetic_prog_questions_${exerciseId}`
    );
    const parsed: unknown = raw ? JSON.parse(raw) : [];
    if (Array.isArray(parsed)) {
      savedList = parsed.filter(
        (item): item is Record<string, unknown> =>
          Boolean(
            item &&
              typeof item === 'object' &&
              typeof (item as Record<string, unknown>).id === 'string'
          )
      );
    }
  } catch {
    return null;
  }

  const solvedCount = savedList.filter(
    (q) => Boolean(q.isSubmitted && q.isCorrect)
  ).length;
  const attemptedCount = savedList.filter(
    (q) => Boolean(q.isSubmitted || (typeof q.attemptsCount === 'number' && q.attemptsCount > 0))
  ).length;

  return {
    exerciseId,
    subjectName: 'Mathematics',
    chapterName: 'Arithmetic Progression',
    exerciseTitle,
    solvedCount,
    attemptedCount,
    totalQuestions,
    hasStarted: attemptedCount > 0,
    isComplete: solvedCount >= totalQuestions,
  };
}

/**
 * Reads real persisted Chapter 4 (Arithmetic Progression) Exercise 1 progress
 * directly from its dedicated localStorage key without eagerly importing the chapter module.
 */
export function getRealArithmeticProgEx1Progress(
  board: BoardType,
  myClass: Grade | null
): ExerciseProgressSummary | null {
  return getRealArithmeticProgExerciseProgress(
    board,
    myClass,
    'cgbse-g10-math-c4-ex1',
    'Exercise 1',
    26
  );
}

/**
 * Reads real persisted Chapter 4 (Arithmetic Progression) Exercise 2 progress
 * directly from its dedicated localStorage key without eagerly importing the chapter module.
 */
export function getRealArithmeticProgEx2Progress(
  board: BoardType,
  myClass: Grade | null
): ExerciseProgressSummary | null {
  return getRealArithmeticProgExerciseProgress(
    board,
    myClass,
    'cgbse-g10-math-c4-ex2',
    'Exercise 2',
    8
  );
}

/**
 * Reads real persisted Chapter 4 (Arithmetic Progression) Exercise 3 progress
 * directly from its dedicated localStorage key without eagerly importing the chapter module.
 */
export function getRealArithmeticProgEx3Progress(
  board: BoardType,
  myClass: Grade | null
): ExerciseProgressSummary | null {
  return getRealArithmeticProgExerciseProgress(
    board,
    myClass,
    'cgbse-g10-math-c4-ex3',
    'Exercise 3',
    25
  );
}

function getRealRatioPropExerciseProgress(
  board: BoardType,
  myClass: Grade | null,
  exerciseId: string,
  exerciseTitle: string,
  totalQuestions: number
): ExerciseProgressSummary | null {
  if (board !== 'cgbse' || myClass?.id !== 'cgbse-g10') {
    return null;
  }

  let savedList: Record<string, unknown>[] = [];
  try {
    const raw = localStorage.getItem(
      `nieve_cgbse_g10_math_ratio_prop_questions_${exerciseId}`
    );
    const parsed: unknown = raw ? JSON.parse(raw) : [];
    if (Array.isArray(parsed)) {
      savedList = parsed.filter(
        (item): item is Record<string, unknown> =>
          Boolean(
            item &&
              typeof item === 'object' &&
              typeof (item as Record<string, unknown>).id === 'string'
          )
      );
    }
  } catch {
    return null;
  }

  const solvedCount = savedList.filter(
    (q) => Boolean(q.isSubmitted && q.isCorrect)
  ).length;
  const attemptedCount = savedList.filter(
    (q) => Boolean(q.isSubmitted || (typeof q.attemptsCount === 'number' && q.attemptsCount > 0))
  ).length;

  return {
    exerciseId,
    subjectName: 'Mathematics',
    chapterName: 'Ratio and Proportion',
    exerciseTitle,
    solvedCount,
    attemptedCount,
    totalQuestions,
    hasStarted: attemptedCount > 0,
    isComplete: solvedCount >= totalQuestions,
  };
}

/**
 * Reads real persisted Chapter 5 (Ratio and Proportion) Exercise 1 progress
 * directly from its dedicated localStorage key without eagerly importing the chapter module.
 */
export function getRealRatioPropEx1Progress(
  board: BoardType,
  myClass: Grade | null
): ExerciseProgressSummary | null {
  return getRealRatioPropExerciseProgress(
    board,
    myClass,
    'cgbse-g10-math-c5-ex1',
    'Exercise 1',
    6
  );
}

/**
 * Reads real persisted Chapter 5 (Ratio and Proportion) Exercise 2 progress
 * directly from its dedicated localStorage key without eagerly importing the chapter module.
 */
export function getRealRatioPropEx2Progress(
  board: BoardType,
  myClass: Grade | null
): ExerciseProgressSummary | null {
  return getRealRatioPropExerciseProgress(
    board,
    myClass,
    'cgbse-g10-math-c5-ex2',
    'Exercise 2',
    5
  );
}

/**
 * Reads real persisted Chapter 5 (Ratio and Proportion) Exercise 3 progress
 * directly from its dedicated localStorage key without eagerly importing the chapter module.
 */
export function getRealRatioPropEx3Progress(
  board: BoardType,
  myClass: Grade | null
): ExerciseProgressSummary | null {
  return getRealRatioPropExerciseProgress(
    board,
    myClass,
    'cgbse-g10-math-c5-ex3',
    'Exercise 3',
    19
  );
}

function getRealCoordGeomExerciseProgress(
  board: BoardType,
  myClass: Grade | null,
  exerciseId: string,
  exerciseTitle: string,
  totalQuestions: number
): ExerciseProgressSummary | null {
  if (board !== 'cgbse' || myClass?.id !== 'cgbse-g10') {
    return null;
  }

  let savedList: Record<string, unknown>[] = [];
  try {
    const raw = localStorage.getItem(
      `nieve_cgbse_g10_math_coord_geom_questions_${exerciseId}`
    );
    const parsed: unknown = raw ? JSON.parse(raw) : [];
    if (Array.isArray(parsed)) {
      savedList = parsed.filter(
        (item): item is Record<string, unknown> =>
          Boolean(
            item &&
              typeof item === 'object' &&
              typeof (item as Record<string, unknown>).id === 'string'
          )
      );
    }
  } catch {
    return null;
  }

  const solvedCount = savedList.filter(
    (q) => Boolean(q.isSubmitted && q.isCorrect)
  ).length;
  const attemptedCount = savedList.filter(
    (q) => Boolean(q.isSubmitted || (typeof q.attemptsCount === 'number' && q.attemptsCount > 0))
  ).length;

  return {
    exerciseId,
    subjectName: 'Mathematics',
    chapterName: 'Coordinate Geometry',
    exerciseTitle,
    solvedCount,
    attemptedCount,
    totalQuestions,
    hasStarted: attemptedCount > 0,
    isComplete: solvedCount >= totalQuestions,
  };
}

/**
 * Reads real persisted Chapter 6 (Coordinate Geometry) Exercise 1 progress
 * directly from its dedicated localStorage key without eagerly importing the chapter module.
 */
export function getRealCoordGeomEx1Progress(
  board: BoardType,
  myClass: Grade | null
): ExerciseProgressSummary | null {
  return getRealCoordGeomExerciseProgress(
    board,
    myClass,
    'cgbse-g10-math-c6-ex1',
    'Exercise 1',
    16
  );
}

/**
 * Reads real persisted Chapter 6 (Coordinate Geometry) Exercise 2 progress
 * directly from its dedicated localStorage key without eagerly importing the chapter module.
 */
export function getRealCoordGeomEx2Progress(
  board: BoardType,
  myClass: Grade | null
): ExerciseProgressSummary | null {
  return getRealCoordGeomExerciseProgress(
    board,
    myClass,
    'cgbse-g10-math-c6-ex2',
    'Exercise 2',
    6
  );
}

/**
 * Reads real persisted Chapter 6 (Coordinate Geometry) Exercise 3 progress
 * directly from its dedicated localStorage key without eagerly importing the chapter module.
 */
export function getRealCoordGeomEx3Progress(
  board: BoardType,
  myClass: Grade | null
): ExerciseProgressSummary | null {
  return getRealCoordGeomExerciseProgress(
    board,
    myClass,
    'cgbse-g10-math-c6-ex3',
    'Exercise 3',
    14
  );
}

function getRealGraphsExerciseProgress(
  board: BoardType,
  myClass: Grade | null,
  exerciseId: string,
  exerciseTitle: string,
  totalQuestions: number
): ExerciseProgressSummary | null {
  if (board !== 'cgbse' || myClass?.id !== 'cgbse-g10') {
    return null;
  }

  let savedList: Record<string, unknown>[] = [];
  try {
    const raw = localStorage.getItem(
      `nieve_cgbse_g10_math_graphs_questions_${exerciseId}`
    );
    const parsed: unknown = raw ? JSON.parse(raw) : [];
    if (Array.isArray(parsed)) {
      savedList = parsed.filter(
        (item): item is Record<string, unknown> =>
          Boolean(
            item &&
              typeof item === 'object' &&
              typeof (item as Record<string, unknown>).id === 'string'
          )
      );
    }
  } catch {
    return null;
  }

  const solvedCount = savedList.filter(
    (q) => Boolean(q.isSubmitted && q.isCorrect)
  ).length;
  const attemptedCount = savedList.filter(
    (q) => Boolean(q.isSubmitted || (typeof q.attemptsCount === 'number' && q.attemptsCount > 0))
  ).length;

  return {
    exerciseId,
    subjectName: 'Mathematics',
    chapterName: 'Graphs',
    exerciseTitle,
    solvedCount,
    attemptedCount,
    totalQuestions,
    hasStarted: attemptedCount > 0,
    isComplete: solvedCount >= totalQuestions,
  };
}

/**
 * Reads real persisted Chapter 7 (Graphs) Exercise 1 progress
 * directly from its dedicated localStorage key without eagerly importing the chapter module.
 */
export function getRealGraphsEx1Progress(
  board: BoardType,
  myClass: Grade | null
): ExerciseProgressSummary | null {
  return getRealGraphsExerciseProgress(
    board,
    myClass,
    'cgbse-g10-math-c7-ex1',
    'Exercise 1',
    12
  );
}

function getRealBankingTaxExerciseProgress(
  board: BoardType,
  myClass: Grade | null,
  exerciseId: string,
  exerciseTitle: string,
  totalQuestions: number
): ExerciseProgressSummary | null {
  if (board !== 'cgbse' || myClass?.id !== 'cgbse-g10') {
    return null;
  }

  let savedList: Record<string, unknown>[] = [];
  try {
    const raw = localStorage.getItem(
      `nieve_cgbse_g10_math_banking_tax_questions_${exerciseId}`
    );
    const parsed: unknown = raw ? JSON.parse(raw) : [];
    if (Array.isArray(parsed)) {
      savedList = parsed.filter(
        (item): item is Record<string, unknown> =>
          Boolean(
            item &&
              typeof item === 'object' &&
              typeof (item as Record<string, unknown>).id === 'string'
          )
      );
    }
  } catch {
    return null;
  }

  const solvedCount = savedList.filter(
    (q) => Boolean(q.isSubmitted && q.isCorrect)
  ).length;
  const attemptedCount = savedList.filter(
    (q) => Boolean(q.isSubmitted || (typeof q.attemptsCount === 'number' && q.attemptsCount > 0))
  ).length;

  return {
    exerciseId,
    subjectName: 'Mathematics',
    chapterName: 'Banking and Taxation',
    exerciseTitle,
    solvedCount,
    attemptedCount,
    totalQuestions,
    hasStarted: attemptedCount > 0,
    isComplete: solvedCount >= totalQuestions,
  };
}

/**
 * Reads real persisted Chapter 8 (Banking and Taxation) Exercise 1 progress
 * directly from its dedicated localStorage key without eagerly importing the chapter module.
 */
export function getRealBankingTaxEx1Progress(
  board: BoardType,
  myClass: Grade | null
): ExerciseProgressSummary | null {
  return getRealBankingTaxExerciseProgress(
    board,
    myClass,
    'cgbse-g10-math-c8-ex1',
    'Exercise 1',
    12
  );
}

/**
 * Reads real persisted Chapter 8 (Banking and Taxation) Exercise 2 progress
 * directly from its dedicated localStorage key without eagerly importing the chapter module.
 */
export function getRealBankingTaxEx2Progress(
  board: BoardType,
  myClass: Grade | null
): ExerciseProgressSummary | null {
  return getRealBankingTaxExerciseProgress(
    board,
    myClass,
    'cgbse-g10-math-c8-ex2',
    'Exercise 2',
    7
  );
}

function getRealTrigoExerciseProgress(
  board: BoardType,
  myClass: Grade | null,
  exerciseId: string,
  exerciseTitle: string,
  totalQuestions: number
): ExerciseProgressSummary | null {
  if (board !== 'cgbse' || myClass?.id !== 'cgbse-g10') {
    return null;
  }

  let savedList: Record<string, unknown>[] = [];
  try {
    const raw = localStorage.getItem(
      `nieve_cgbse_g10_math_trigo_questions_${exerciseId}`
    );
    const parsed: unknown = raw ? JSON.parse(raw) : [];
    if (Array.isArray(parsed)) {
      savedList = parsed.filter(
        (item): item is Record<string, unknown> =>
          Boolean(
            item &&
              typeof item === 'object' &&
              typeof (item as Record<string, unknown>).id === 'string'
          )
      );
    }
  } catch {
    return null;
  }

  const solvedCount = savedList.filter(
    (q) => Boolean(q.isSubmitted && q.isCorrect)
  ).length;
  const attemptedCount = savedList.filter(
    (q) => Boolean(q.isSubmitted || (typeof q.attemptsCount === 'number' && q.attemptsCount > 0))
  ).length;

  return {
    exerciseId,
    subjectName: 'Mathematics',
    chapterName: 'Trigonometric Equations and Identities',
    exerciseTitle,
    solvedCount,
    attemptedCount,
    totalQuestions,
    hasStarted: attemptedCount > 0,
    isComplete: solvedCount >= totalQuestions,
  };
}

/**
 * Reads real persisted Chapter 9 (Trigonometric Equations and Identities) Exercise 1 progress
 * directly from its dedicated localStorage key without eagerly importing the chapter module.
 */
export function getRealTrigoEx1Progress(
  board: BoardType,
  myClass: Grade | null
): ExerciseProgressSummary | null {
  return getRealTrigoExerciseProgress(
    board,
    myClass,
    'cgbse-g10-math-c9-ex1',
    'Exercise 1',
    11
  );
}

/**
 * Reads real persisted Chapter 9 (Trigonometric Equations and Identities) Exercise 2 progress
 * directly from its dedicated localStorage key without eagerly importing the chapter module.
 */
export function getRealTrigoEx2Progress(
  board: BoardType,
  myClass: Grade | null
): ExerciseProgressSummary | null {
  return getRealTrigoExerciseProgress(
    board,
    myClass,
    'cgbse-g10-math-c9-ex2',
    'Exercise 2',
    5
  );
}

/**
 * Reads real persisted Chapter 9 (Trigonometric Equations and Identities) Exercise 3 progress
 * directly from its dedicated localStorage key without eagerly importing the chapter module.
 */
export function getRealTrigoEx3Progress(
  board: BoardType,
  myClass: Grade | null
): ExerciseProgressSummary | null {
  return getRealTrigoExerciseProgress(
    board,
    myClass,
    'cgbse-g10-math-c9-ex3',
    'Exercise 3',
    22
  );
}

function getRealHeightDistExerciseProgress(
  board: BoardType,
  myClass: Grade | null,
  exerciseId: string,
  exerciseTitle: string,
  totalQuestions: number
): ExerciseProgressSummary | null {
  if (board !== 'cgbse' || myClass?.id !== 'cgbse-g10') {
    return null;
  }

  let savedList: Record<string, unknown>[] = [];
  try {
    const raw = localStorage.getItem(
      `nieve_cgbse_g10_math_height_dist_questions_${exerciseId}`
    );
    const parsed: unknown = raw ? JSON.parse(raw) : [];
    if (Array.isArray(parsed)) {
      savedList = parsed.filter(
        (item): item is Record<string, unknown> =>
          Boolean(
            item &&
              typeof item === 'object' &&
              typeof (item as Record<string, unknown>).id === 'string'
          )
      );
    }
  } catch {
    return null;
  }

  const solvedCount = savedList.filter(
    (q) => Boolean(q.isSubmitted && q.isCorrect)
  ).length;
  const attemptedCount = savedList.filter(
    (q) => Boolean(q.isSubmitted || (typeof q.attemptsCount === 'number' && q.attemptsCount > 0))
  ).length;

  return {
    exerciseId,
    subjectName: 'Mathematics',
    chapterName: 'Height and Distance',
    exerciseTitle,
    solvedCount,
    attemptedCount,
    totalQuestions,
    hasStarted: attemptedCount > 0,
    isComplete: solvedCount >= totalQuestions,
  };
}

/**
 * Reads real persisted Chapter 10 (Height and Distance) Exercise 1 progress
 * directly from its dedicated localStorage key without eagerly importing the chapter module.
 */
export function getRealHeightDistEx1Progress(
  board: BoardType,
  myClass: Grade | null
): ExerciseProgressSummary | null {
  return getRealHeightDistExerciseProgress(
    board,
    myClass,
    'cgbse-g10-math-c10-ex1',
    'Exercise 1',
    11
  );
}

function getRealSimilarityExerciseProgress(
  board: BoardType,
  myClass: Grade | null,
  exerciseId: string,
  exerciseTitle: string,
  totalQuestions: number
): ExerciseProgressSummary | null {
  if (board !== 'cgbse' || myClass?.id !== 'cgbse-g10') {
    return null;
  }

  let savedList: Record<string, unknown>[] = [];
  try {
    const raw = localStorage.getItem(
      `nieve_cgbse_g10_math_similarity_questions_${exerciseId}`
    );
    const parsed: unknown = raw ? JSON.parse(raw) : [];
    if (Array.isArray(parsed)) {
      savedList = parsed.filter(
        (item): item is Record<string, unknown> =>
          Boolean(
            item &&
              typeof item === 'object' &&
              typeof (item as Record<string, unknown>).id === 'string'
          )
      );
    }
  } catch {
    return null;
  }

  const solvedCount = savedList.filter(
    (q) => Boolean(q.isSubmitted && q.isCorrect)
  ).length;
  const attemptedCount = savedList.filter(
    (q) => Boolean(q.isSubmitted || (typeof q.attemptsCount === 'number' && q.attemptsCount > 0))
  ).length;

  return {
    exerciseId,
    subjectName: 'Mathematics',
    chapterName: 'Similarity in Geometrical Shapes',
    exerciseTitle,
    solvedCount,
    attemptedCount,
    totalQuestions,
    hasStarted: attemptedCount > 0,
    isComplete: solvedCount >= totalQuestions,
  };
}

export function getRealSimilarityEx1Progress(
  board: BoardType,
  myClass: Grade | null
): ExerciseProgressSummary | null {
  return getRealSimilarityExerciseProgress(
    board,
    myClass,
    'cgbse-g10-math-c11-ex1',
    'Exercise 1',
    3
  );
}

export function getRealSimilarityEx2Progress(
  board: BoardType,
  myClass: Grade | null
): ExerciseProgressSummary | null {
  return getRealSimilarityExerciseProgress(
    board,
    myClass,
    'cgbse-g10-math-c11-ex2',
    'Exercise 2',
    10
  );
}

export function getRealSimilarityEx3Progress(
  board: BoardType,
  myClass: Grade | null
): ExerciseProgressSummary | null {
  return getRealSimilarityExerciseProgress(
    board,
    myClass,
    'cgbse-g10-math-c11-ex3',
    'Exercise 3',
    10
  );
}

export function getRealSimilarityEx4Progress(
  board: BoardType,
  myClass: Grade | null
): ExerciseProgressSummary | null {
  return getRealSimilarityExerciseProgress(
    board,
    myClass,
    'cgbse-g10-math-c11-ex4',
    'Exercise 4',
    9
  );
}

export function getRealSimilarityEx5Progress(
  board: BoardType,
  myClass: Grade | null
): ExerciseProgressSummary | null {
  return getRealSimilarityExerciseProgress(
    board,
    myClass,
    'cgbse-g10-math-c11-ex5',
    'Exercise 5',
    10
  );
}

function getRealCirclesExerciseProgress(
  board: BoardType,
  myClass: Grade | null,
  exerciseId: string,
  exerciseTitle: string,
  totalQuestions: number
): ExerciseProgressSummary | null {
  if (board !== 'cgbse' || myClass?.id !== 'cgbse-g10') {
    return null;
  }

  let savedList: Record<string, unknown>[] = [];
  try {
    const raw = localStorage.getItem(
      `nieve_cgbse_g10_math_circles_questions_${exerciseId}`
    );
    const parsed: unknown = raw ? JSON.parse(raw) : [];
    if (Array.isArray(parsed)) {
      savedList = parsed.filter(
        (item): item is Record<string, unknown> =>
          Boolean(
            item &&
              typeof item === 'object' &&
              typeof (item as Record<string, unknown>).id === 'string'
          )
      );
    }
  } catch {
    return null;
  }

  const solvedCount = savedList.filter(
    (q) => Boolean(q.isSubmitted && q.isCorrect)
  ).length;
  const attemptedCount = savedList.filter(
    (q) => Boolean(q.isSubmitted || (typeof q.attemptsCount === 'number' && q.attemptsCount > 0))
  ).length;

  return {
    exerciseId,
    subjectName: 'Mathematics',
    chapterName: 'Circle and Tangents',
    exerciseTitle,
    solvedCount,
    attemptedCount,
    totalQuestions,
    hasStarted: attemptedCount > 0,
    isComplete: solvedCount >= totalQuestions,
  };
}

export function getRealCirclesEx1Progress(
  board: BoardType,
  myClass: Grade | null
): ExerciseProgressSummary | null {
  return getRealCirclesExerciseProgress(
    board,
    myClass,
    'cgbse-g10-math-c12-ex1',
    'Exercise 1',
    8
  );
}

export function getRealCirclesEx2Progress(
  board: BoardType,
  myClass: Grade | null
): ExerciseProgressSummary | null {
  return getRealCirclesExerciseProgress(
    board,
    myClass,
    'cgbse-g10-math-c12-ex2',
    'Exercise 2',
    5
  );
}

export function getRealCirclesEx3Progress(
  board: BoardType,
  myClass: Grade | null
): ExerciseProgressSummary | null {
  return getRealCirclesExerciseProgress(
    board,
    myClass,
    'cgbse-g10-math-c12-ex3',
    'Exercise 3',
    8
  );
}

export function getRealCirclesEx4Progress(
  board: BoardType,
  myClass: Grade | null
): ExerciseProgressSummary | null {
  return getRealCirclesExerciseProgress(
    board,
    myClass,
    'cgbse-g10-math-c12-ex4',
    'Exercise 4',
    9
  );
}

export function getRealCirclesEx5Progress(
  board: BoardType,
  myClass: Grade | null
): ExerciseProgressSummary | null {
  return getRealCirclesExerciseProgress(
    board,
    myClass,
    'cgbse-g10-math-c12-ex5',
    'Exercise 5',
    6
  );
}

function getRealConstructionsExerciseProgress(
  board: BoardType,
  myClass: Grade | null,
  exerciseId: string,
  exerciseTitle: string,
  totalQuestions: number
): ExerciseProgressSummary | null {
  if (board !== 'cgbse' || myClass?.id !== 'cgbse-g10') {
    return null;
  }

  let savedList: Record<string, unknown>[] = [];
  try {
    const raw = localStorage.getItem(
      `nieve_cgbse_g10_math_constructions_questions_${exerciseId}`
    );
    const parsed: unknown = raw ? JSON.parse(raw) : [];
    if (Array.isArray(parsed)) {
      savedList = parsed.filter(
        (item): item is Record<string, unknown> =>
          Boolean(
            item &&
              typeof item === 'object' &&
              typeof (item as Record<string, unknown>).id === 'string'
          )
      );
    }
  } catch {
    return null;
  }

  const solvedCount = savedList.filter(
    (q) => Boolean(q.isSubmitted && q.isCorrect)
  ).length;
  const attemptedCount = savedList.filter(
    (q) => Boolean(q.isSubmitted || (typeof q.attemptsCount === 'number' && q.attemptsCount > 0))
  ).length;

  return {
    exerciseId,
    subjectName: 'Mathematics',
    chapterName: 'Geometrical Constructions',
    exerciseTitle,
    solvedCount,
    attemptedCount,
    totalQuestions,
    hasStarted: attemptedCount > 0,
    isComplete: solvedCount >= totalQuestions,
  };
}

export function getRealConstructionsEx1Progress(
  board: BoardType,
  myClass: Grade | null
): ExerciseProgressSummary | null {
  return getRealConstructionsExerciseProgress(
    board,
    myClass,
    'cgbse-g10-math-c13-ex1',
    'Exercise 1',
    6
  );
}

export function getRealConstructionsEx2Progress(
  board: BoardType,
  myClass: Grade | null
): ExerciseProgressSummary | null {
  return getRealConstructionsExerciseProgress(
    board,
    myClass,
    'cgbse-g10-math-c13-ex2',
    'Exercise 2',
    4
  );
}

export function getRealConstructionsEx3Progress(
  board: BoardType,
  myClass: Grade | null
): ExerciseProgressSummary | null {
  return getRealConstructionsExerciseProgress(
    board,
    myClass,
    'cgbse-g10-math-c13-ex3',
    'Exercise 3',
    12
  );
}

function getRealProofsExerciseProgress(
  board: BoardType,
  myClass: Grade | null,
  exerciseId: string,
  exerciseTitle: string,
  totalQuestions: number
): ExerciseProgressSummary | null {
  if (board !== 'cgbse' || myClass?.id !== 'cgbse-g10') {
    return null;
  }

  let savedList: Record<string, unknown>[] = [];
  try {
    const raw = localStorage.getItem(
      `nieve_cgbse_g10_math_proofs_questions_${exerciseId}`
    );
    const parsed: unknown = raw ? JSON.parse(raw) : [];
    if (Array.isArray(parsed)) {
      savedList = parsed.filter(
        (item): item is Record<string, unknown> =>
          Boolean(
            item &&
              typeof item === 'object' &&
              typeof (item as Record<string, unknown>).id === 'string'
          )
      );
    }
  } catch {
    return null;
  }

  const solvedCount = savedList.filter(
    (q) => Boolean(q.isSubmitted && q.isCorrect)
  ).length;
  const attemptedCount = savedList.filter(
    (q) => Boolean(q.isSubmitted || (typeof q.attemptsCount === 'number' && q.attemptsCount > 0))
  ).length;

  return {
    exerciseId,
    subjectName: 'Mathematics',
    chapterName: 'Proof of Mathematical Statements',
    exerciseTitle,
    solvedCount,
    attemptedCount,
    totalQuestions,
    hasStarted: attemptedCount > 0,
    isComplete: solvedCount >= totalQuestions,
  };
}

export function getRealProofsEx1Progress(
  board: BoardType,
  myClass: Grade | null
): ExerciseProgressSummary | null {
  return getRealProofsExerciseProgress(
    board,
    myClass,
    'cgbse-g10-math-c14-ex1',
    'Exercise 1',
    15
  );
}

export function getRealProofsEx2Progress(
  board: BoardType,
  myClass: Grade | null
): ExerciseProgressSummary | null {
  return getRealProofsExerciseProgress(
    board,
    myClass,
    'cgbse-g10-math-c14-ex2',
    'Exercise 2',
    12
  );
}

export function getRealProofsEx3Progress(
  board: BoardType,
  myClass: Grade | null
): ExerciseProgressSummary | null {
  return getRealProofsExerciseProgress(
    board,
    myClass,
    'cgbse-g10-math-c14-ex3',
    'Exercise 3',
    5
  );
}

function getRealSolidsExerciseProgress(
  board: BoardType,
  myClass: Grade | null,
  exerciseId: string,
  exerciseTitle: string,
  totalQuestions: number
): ExerciseProgressSummary | null {
  if (board !== 'cgbse' || myClass?.id !== 'cgbse-g10') {
    return null;
  }

  let savedList: Record<string, unknown>[] = [];
  try {
    const raw = localStorage.getItem(
      `nieve_cgbse_g10_math_solids_questions_${exerciseId}`
    );
    const parsed: unknown = raw ? JSON.parse(raw) : [];
    if (Array.isArray(parsed)) {
      savedList = parsed.filter(
        (item): item is Record<string, unknown> =>
          Boolean(
            item &&
              typeof item === 'object' &&
              typeof (item as Record<string, unknown>).id === 'string'
          )
      );
    }
  } catch {
    return null;
  }

  const solvedCount = savedList.filter(
    (q) => Boolean(q.isSubmitted && q.isCorrect)
  ).length;
  const attemptedCount = savedList.filter(
    (q) => Boolean(q.isSubmitted || (typeof q.attemptsCount === 'number' && q.attemptsCount > 0))
  ).length;

  return {
    exerciseId,
    subjectName: 'Mathematics',
    chapterName: 'Surface Area and Volume of Solids',
    exerciseTitle,
    solvedCount,
    attemptedCount,
    totalQuestions,
    hasStarted: attemptedCount > 0,
    isComplete: solvedCount >= totalQuestions,
  };
}

export function getRealSolidsEx1Progress(
  board: BoardType,
  myClass: Grade | null
): ExerciseProgressSummary | null {
  return getRealSolidsExerciseProgress(
    board,
    myClass,
    'cgbse-g10-math-c15-ex1',
    'Exercise 1',
    3
  );
}

export function getRealSolidsEx2Progress(
  board: BoardType,
  myClass: Grade | null
): ExerciseProgressSummary | null {
  return getRealSolidsExerciseProgress(
    board,
    myClass,
    'cgbse-g10-math-c15-ex2',
    'Exercise 2',
    16
  );
}

export function getRealSolidsEx3Progress(
  board: BoardType,
  myClass: Grade | null
): ExerciseProgressSummary | null {
  return getRealSolidsExerciseProgress(
    board,
    myClass,
    'cgbse-g10-math-c15-ex3',
    'Exercise 3',
    11
  );
}

export function getRealSolidsEx4Progress(
  board: BoardType,
  myClass: Grade | null
): ExerciseProgressSummary | null {
  return getRealSolidsExerciseProgress(
    board,
    myClass,
    'cgbse-g10-math-c15-ex4',
    'Exercise 4',
    13
  );
}

export function getRealSolidsEx5Progress(
  board: BoardType,
  myClass: Grade | null
): ExerciseProgressSummary | null {
  return getRealSolidsExerciseProgress(
    board,
    myClass,
    'cgbse-g10-math-c15-ex5',
    'Exercise 5',
    5
  );
}

function getRealDataAnalysisExerciseProgress(
  board: BoardType,
  myClass: Grade | null,
  exerciseId: string,
  exerciseTitle: string,
  totalQuestions: number
): ExerciseProgressSummary | null {
  if (board !== 'cgbse' || myClass?.id !== 'cgbse-g10') {
    return null;
  }

  let savedList: Record<string, unknown>[] = [];
  try {
    const raw = localStorage.getItem(
      `nieve_cgbse_g10_math_data_analysis_questions_${exerciseId}`
    );
    const parsed: unknown = raw ? JSON.parse(raw) : [];
    if (Array.isArray(parsed)) {
      savedList = parsed.filter(
        (item): item is Record<string, unknown> =>
          Boolean(
            item &&
              typeof item === 'object' &&
              typeof (item as Record<string, unknown>).id === 'string'
          )
      );
    }
  } catch {
    return null;
  }

  const solvedCount = savedList.filter(
    (q) => Boolean(q.isSubmitted && q.isCorrect)
  ).length;
  const attemptedCount = savedList.filter(
    (q) => Boolean(q.isSubmitted || (typeof q.attemptsCount === 'number' && q.attemptsCount > 0))
  ).length;

  return {
    exerciseId,
    subjectName: 'Mathematics',
    chapterName: 'Data Analysis',
    exerciseTitle,
    solvedCount,
    attemptedCount,
    totalQuestions,
    hasStarted: attemptedCount > 0,
    isComplete: solvedCount >= totalQuestions,
  };
}

export function getRealDataAnalysisEx1Progress(
  board: BoardType,
  myClass: Grade | null
): ExerciseProgressSummary | null {
  return getRealDataAnalysisExerciseProgress(
    board,
    myClass,
    'cgbse-g10-math-c16-ex1',
    'Exercise 1',
    13
  );
}

export function getRealDataAnalysisEx2Progress(
  board: BoardType,
  myClass: Grade | null
): ExerciseProgressSummary | null {
  return getRealDataAnalysisExerciseProgress(
    board,
    myClass,
    'cgbse-g10-math-c16-ex2',
    'Exercise 2',
    5
  );
}

/**
 * Builds the exact Grade -> Subject -> Chapter -> Topic resume target for CGBSE Class 10 Polynomials Exercise 1.
 */
export function getPolynomialsEx1ResumeTarget(): {
  grade: Grade;
  subject: Subject;
  chapter: Chapter;
  topic: Topic;
} | null {
  const mathSubject = cgbseClass10Subjects.find((s) => s.id === 'cgbse-g10-math');
  const ex1Info = POLYNOMIALS_EXERCISES.find((e) => e.id === 'cgbse-g10-math-c1-ex1');
  if (!mathSubject || !ex1Info) return null;

  const chapter: Chapter = {
    id: POLYNOMIALS_CHAPTER_ID,
    subjectId: mathSubject.id,
    name: 'Polynomials',
    description: 'Polynomials concept modules and 4 chapter exercises.',
    order: 1,
    totalTopics: 4,
  };

  const topic: Topic = {
    id: ex1Info.id,
    chapterId: chapter.id,
    name: ex1Info.title,
    description: ex1Info.description,
    order: ex1Info.exerciseNumber,
    durationMinutes: 40,
    type: 'interactive',
  };

  return {
    grade: CGBSE_CLASS_10_GRADE,
    subject: mathSubject,
    chapter,
    topic,
  };
}

/**
 * Formats the student's active board and class label (e.g. "CGBSE · Class 10").
 */
export function formatBoardClassLabel(board: BoardType, myClass: Grade | null): string {
  const boardLabel = board.toUpperCase();
  return myClass ? `${boardLabel} · ${myClass.name}` : `${boardLabel} · No class selected`;
}
