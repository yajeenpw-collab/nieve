import {
  QUADRATIC_EQ_CHAPTER_ID,
  QUADRATIC_EQ_EXERCISES,
  QUADRATIC_EQ_STORAGE_KEY_PREFIX,
  VERIFIED_QUADRATIC_EQ_EX1_QUESTIONS,
  VERIFIED_QUADRATIC_EQ_EX2_QUESTIONS,
  VERIFIED_QUADRATIC_EQ_EX3_QUESTIONS,
  VERIFIED_QUADRATIC_EQ_EX4_QUESTIONS,
  VERIFIED_QUADRATIC_EQ_EX5_QUESTIONS,
} from '../cgbseClass10MathQuadraticEqData';
import { ExercisesChapterModule } from './types';

const VERIFIED_BY_EXERCISE_ID = {
  'cgbse-g10-math-c3-ex1': VERIFIED_QUADRATIC_EQ_EX1_QUESTIONS,
  'cgbse-g10-math-c3-ex2': VERIFIED_QUADRATIC_EQ_EX2_QUESTIONS,
  'cgbse-g10-math-c3-ex3': VERIFIED_QUADRATIC_EQ_EX3_QUESTIONS,
  'cgbse-g10-math-c3-ex4': VERIFIED_QUADRATIC_EQ_EX4_QUESTIONS,
  'cgbse-g10-math-c3-ex5': VERIFIED_QUADRATIC_EQ_EX5_QUESTIONS,
};

export const chapterModule: ExercisesChapterModule = {
  board: 'cgbse',
  gradeId: 'cgbse-g10',
  subjectId: 'cgbse-g10-math',
  chapterId: QUADRATIC_EQ_CHAPTER_ID,
  title: 'Quadratic Equations',
  subtitle: 'Identifying quadratic equations, roots, factorisation, and the quadratic formula.',
  mode: 'exercises',
  storageKeyPrefix: QUADRATIC_EQ_STORAGE_KEY_PREFIX,
  exercises: QUADRATIC_EQ_EXERCISES.map((ex) => {
    const questions =
      VERIFIED_BY_EXERCISE_ID[ex.id as keyof typeof VERIFIED_BY_EXERCISE_ID] ?? [];
    const questionCount = questions.length;
    return {
      ...ex,
      questionCount,
      isReady: questionCount > 0,
    };
  }),
  verifiedQuestionsByExerciseId: {
    'cgbse-g10-math-c3-ex1': VERIFIED_QUADRATIC_EQ_EX1_QUESTIONS,
    'cgbse-g10-math-c3-ex2': VERIFIED_QUADRATIC_EQ_EX2_QUESTIONS,
    'cgbse-g10-math-c3-ex3': VERIFIED_QUADRATIC_EQ_EX3_QUESTIONS,
    'cgbse-g10-math-c3-ex4': VERIFIED_QUADRATIC_EQ_EX4_QUESTIONS,
    'cgbse-g10-math-c3-ex5': VERIFIED_QUADRATIC_EQ_EX5_QUESTIONS,
  },
};

export default chapterModule;
