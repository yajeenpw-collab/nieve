import { BoardType } from '../context/UserPreferencesContext';
import { Chapter, Grade, Subject, Topic } from '../types/academic';
import {
  getPolynomialsQuestions,
  PolynomialDivisionQuestion,
  POLYNOMIALS_CHAPTER_ID,
  POLYNOMIALS_EXERCISES,
} from '../data/cgbseClass10MathPolynomialsData';
import { cgbseClass10Subjects } from '../data/cgbseClass10Data';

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

const CGBSE_LIVE_CONTENT_SUBJECT_IDS = new Set<string>([
  'cgbse-g10-math',
  'cgbse-g10-hin',
]);

export const CGBSE_CLASS_10_GRADE: Grade = {
  id: 'cgbse-g10',
  name: 'Class 10',
  description: 'Secondary board examination year',
  level: 10,
  group: 'secondary',
};

/**
 * Returns true only for subjects that have authored live chapters/exercises under the active board.
 * Strictly isolated by board: CBSE never inherits CGBSE live-subject status.
 */
export function hasLiveSubjectContent(subjectId: string, board: BoardType): boolean {
  if (board !== 'cgbse') return false;
  return CGBSE_LIVE_CONTENT_SUBJECT_IDS.has(subjectId);
}

/**
 * Reads real persisted Polynomials Exercise 1 progress from localStorage.
 * Returns null if the active board/class is not CGBSE Class 10 or if localStorage is unavailable.
 */
export function getRealExercise1Progress(
  board: BoardType,
  myClass: Grade | null
): ExerciseProgressSummary | null {
  if (board !== 'cgbse' || myClass?.id !== 'cgbse-g10') {
    return null;
  }

  const exerciseId = 'cgbse-g10-math-c1-ex1';
  let questions: PolynomialDivisionQuestion[] = [];
  try {
    questions = getPolynomialsQuestions(exerciseId) as PolynomialDivisionQuestion[];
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
    exerciseTitle: 'Exercise 1',
    solvedCount,
    attemptedCount,
    totalQuestions,
    hasStarted: attemptedCount > 0,
    isComplete: totalQuestions > 0 && solvedCount === totalQuestions,
  };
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
