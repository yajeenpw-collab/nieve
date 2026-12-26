import {
  RATIO_PROP_CHAPTER_ID,
  RATIO_PROP_EXERCISES,
  RATIO_PROP_STORAGE_KEY_PREFIX,
  VERIFIED_RATIO_PROP_EX1_QUESTIONS,
  VERIFIED_RATIO_PROP_EX2_QUESTIONS,
  VERIFIED_RATIO_PROP_EX3_QUESTIONS,
} from '../cgbseClass10MathRatioPropData';
import { ExercisesChapterModule } from './types';

const VERIFIED_BY_EXERCISE_ID = {
  'cgbse-g10-math-c5-ex1': VERIFIED_RATIO_PROP_EX1_QUESTIONS,
  'cgbse-g10-math-c5-ex2': VERIFIED_RATIO_PROP_EX2_QUESTIONS,
  'cgbse-g10-math-c5-ex3': VERIFIED_RATIO_PROP_EX3_QUESTIONS,
};

export const chapterModule: ExercisesChapterModule = {
  board: 'cgbse',
  gradeId: 'cgbse-g10',
  subjectId: 'cgbse-g10-math',
  chapterId: RATIO_PROP_CHAPTER_ID,
  title: 'Ratio and Proportion',
  subtitle: 'Ratios, work efficiency, shares, mixtures, proportion, and direct/inverse variation.',
  mode: 'exercises',
  storageKeyPrefix: RATIO_PROP_STORAGE_KEY_PREFIX,
  exercises: RATIO_PROP_EXERCISES.map((ex) => {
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
    'cgbse-g10-math-c5-ex1': VERIFIED_RATIO_PROP_EX1_QUESTIONS,
    'cgbse-g10-math-c5-ex2': VERIFIED_RATIO_PROP_EX2_QUESTIONS,
    'cgbse-g10-math-c5-ex3': VERIFIED_RATIO_PROP_EX3_QUESTIONS,
  },
};

export default chapterModule;
