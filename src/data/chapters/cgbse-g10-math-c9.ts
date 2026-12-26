import {
  TRIGO_CHAPTER_ID,
  TRIGO_EXERCISES,
  TRIGO_STORAGE_KEY_PREFIX,
  VERIFIED_TRIGO_EX1_QUESTIONS,
  VERIFIED_TRIGO_EX2_QUESTIONS,
  VERIFIED_TRIGO_EX3_QUESTIONS,
} from '../cgbseClass10MathTrigoData';
import { ExercisesChapterModule } from './types';

const VERIFIED_BY_EXERCISE_ID = {
  'cgbse-g10-math-c9-ex1': VERIFIED_TRIGO_EX1_QUESTIONS,
  'cgbse-g10-math-c9-ex2': VERIFIED_TRIGO_EX2_QUESTIONS,
  'cgbse-g10-math-c9-ex3': VERIFIED_TRIGO_EX3_QUESTIONS,
};

export const chapterModule: ExercisesChapterModule = {
  board: 'cgbse',
  gradeId: 'cgbse-g10',
  subjectId: 'cgbse-g10-math',
  chapterId: TRIGO_CHAPTER_ID,
  title: 'Trigonometric Equations and Identities',
  subtitle: 'Proving identities, solving trigonometric equations, and applying complementary angle relations.',
  mode: 'exercises',
  storageKeyPrefix: TRIGO_STORAGE_KEY_PREFIX,
  exercises: TRIGO_EXERCISES.map((ex) => {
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
    'cgbse-g10-math-c9-ex1': VERIFIED_TRIGO_EX1_QUESTIONS,
    'cgbse-g10-math-c9-ex2': VERIFIED_TRIGO_EX2_QUESTIONS,
    'cgbse-g10-math-c9-ex3': VERIFIED_TRIGO_EX3_QUESTIONS,
  },
};

export default chapterModule;
