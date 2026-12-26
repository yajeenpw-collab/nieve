import {
  BANKING_TAX_CHAPTER_ID,
  BANKING_TAX_EXERCISES,
  BANKING_TAX_STORAGE_KEY_PREFIX,
  VERIFIED_BANKING_TAX_EX1_QUESTIONS,
  VERIFIED_BANKING_TAX_EX2_QUESTIONS,
} from '../cgbseClass10MathBankingTaxData';
import { ExercisesChapterModule } from './types';

const VERIFIED_BY_EXERCISE_ID = {
  'cgbse-g10-math-c8-ex1': VERIFIED_BANKING_TAX_EX1_QUESTIONS,
  'cgbse-g10-math-c8-ex2': VERIFIED_BANKING_TAX_EX2_QUESTIONS,
};

export const chapterModule: ExercisesChapterModule = {
  board: 'cgbse',
  gradeId: 'cgbse-g10',
  subjectId: 'cgbse-g10-math',
  chapterId: BANKING_TAX_CHAPTER_ID,
  title: 'Banking and Taxation',
  subtitle: 'Recurring deposits, compounded fixed deposits, income tax slabs, exemptions, and cess.',
  mode: 'exercises',
  storageKeyPrefix: BANKING_TAX_STORAGE_KEY_PREFIX,
  exercises: BANKING_TAX_EXERCISES.map((ex) => {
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
    'cgbse-g10-math-c8-ex1': VERIFIED_BANKING_TAX_EX1_QUESTIONS,
    'cgbse-g10-math-c8-ex2': VERIFIED_BANKING_TAX_EX2_QUESTIONS,
  },
};

export default chapterModule;
