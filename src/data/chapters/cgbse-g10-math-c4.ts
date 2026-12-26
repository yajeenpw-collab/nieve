import {
  ARITHMETIC_PROG_CHAPTER_ID,
  ARITHMETIC_PROG_EXERCISES,
  ARITHMETIC_PROG_STORAGE_KEY_PREFIX,
  VERIFIED_ARITHMETIC_PROG_EX1_QUESTIONS,
  VERIFIED_ARITHMETIC_PROG_EX2_QUESTIONS,
  VERIFIED_ARITHMETIC_PROG_EX3_QUESTIONS,
} from '../cgbseClass10MathArithmeticProgData';
import { ExercisesChapterModule } from './types';

const VERIFIED_BY_EXERCISE_ID = {
  'cgbse-g10-math-c4-ex1': VERIFIED_ARITHMETIC_PROG_EX1_QUESTIONS,
  'cgbse-g10-math-c4-ex2': VERIFIED_ARITHMETIC_PROG_EX2_QUESTIONS,
  'cgbse-g10-math-c4-ex3': VERIFIED_ARITHMETIC_PROG_EX3_QUESTIONS,
};

export const chapterModule: ExercisesChapterModule = {
  board: 'cgbse',
  gradeId: 'cgbse-g10',
  subjectId: 'cgbse-g10-math',
  chapterId: ARITHMETIC_PROG_CHAPTER_ID,
  title: 'Arithmetic Progression',
  subtitle: 'Identifying APs, common difference, nth term, and sum of n terms.',
  mode: 'exercises',
  storageKeyPrefix: ARITHMETIC_PROG_STORAGE_KEY_PREFIX,
  exercises: ARITHMETIC_PROG_EXERCISES.map((ex) => {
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
    'cgbse-g10-math-c4-ex1': VERIFIED_ARITHMETIC_PROG_EX1_QUESTIONS,
    'cgbse-g10-math-c4-ex2': VERIFIED_ARITHMETIC_PROG_EX2_QUESTIONS,
    'cgbse-g10-math-c4-ex3': VERIFIED_ARITHMETIC_PROG_EX3_QUESTIONS,
  },
};

export default chapterModule;
