import {
  POLYNOMIALS_CHAPTER_ID,
  POLYNOMIALS_EXERCISES,
  VERIFIED_EXERCISE_1_QUESTIONS,
  VERIFIED_EXERCISE_2_QUESTIONS,
  VERIFIED_EXERCISE_3_QUESTIONS,
  VERIFIED_EXERCISE_4_QUESTIONS,
} from '../cgbseClass10MathPolynomialsData';
import { ExercisesChapterModule } from './types';

const VERIFIED_BY_EXERCISE_ID = {
  'cgbse-g10-math-c1-ex1': VERIFIED_EXERCISE_1_QUESTIONS,
  'cgbse-g10-math-c1-ex2': VERIFIED_EXERCISE_2_QUESTIONS,
  'cgbse-g10-math-c1-ex3': VERIFIED_EXERCISE_3_QUESTIONS,
  'cgbse-g10-math-c1-ex4': VERIFIED_EXERCISE_4_QUESTIONS,
};

export const chapterModule: ExercisesChapterModule = {
  board: 'cgbse',
  gradeId: 'cgbse-g10',
  subjectId: 'cgbse-g10-math',
  chapterId: POLYNOMIALS_CHAPTER_ID,
  title: 'Polynomials',
  subtitle: 'Step-by-step polynomial division, factor theorem, and remainder theorem exercises.',
  mode: 'exercises',
  exercises: POLYNOMIALS_EXERCISES.map((ex) => {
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
    'cgbse-g10-math-c1-ex1': VERIFIED_EXERCISE_1_QUESTIONS,
    'cgbse-g10-math-c1-ex2': VERIFIED_EXERCISE_2_QUESTIONS,
    'cgbse-g10-math-c1-ex3': VERIFIED_EXERCISE_3_QUESTIONS,
    'cgbse-g10-math-c1-ex4': VERIFIED_EXERCISE_4_QUESTIONS,
  },
};

export default chapterModule;
