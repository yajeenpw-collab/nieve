import {
  POLYNOMIALS_CHAPTER_ID,
  POLYNOMIALS_EXERCISES,
  VERIFIED_EXERCISE_1_QUESTIONS,
} from '../cgbseClass10MathPolynomialsData';
import { ExercisesChapterModule } from './types';

export const chapterModule: ExercisesChapterModule = {
  board: 'cgbse',
  gradeId: 'cgbse-g10',
  subjectId: 'cgbse-g10-math',
  chapterId: POLYNOMIALS_CHAPTER_ID,
  title: 'Polynomials',
  subtitle: 'Step-by-step polynomial division, factor theorem, and remainder theorem exercises.',
  mode: 'exercises',
  exercises: POLYNOMIALS_EXERCISES.map((ex) => {
    const isEx1 = ex.id === 'cgbse-g10-math-c1-ex1';
    const questionCount = isEx1 ? VERIFIED_EXERCISE_1_QUESTIONS.length : 0;
    return {
      ...ex,
      questionCount,
      isReady: questionCount > 0,
    };
  }),
  verifiedQuestionsByExerciseId: {
    'cgbse-g10-math-c1-ex1': VERIFIED_EXERCISE_1_QUESTIONS,
  },
};

export default chapterModule;
