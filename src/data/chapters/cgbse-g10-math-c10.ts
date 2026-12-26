import {
  HEIGHT_DIST_CHAPTER_ID,
  HEIGHT_DIST_EXERCISES,
  HEIGHT_DIST_STORAGE_KEY_PREFIX,
  VERIFIED_HEIGHT_DIST_EX1_QUESTIONS,
} from '../cgbseClass10MathHeightDistData';
import { ExercisesChapterModule } from './types';

const VERIFIED_BY_EXERCISE_ID = {
  'cgbse-g10-math-c10-ex1': VERIFIED_HEIGHT_DIST_EX1_QUESTIONS,
};

export const chapterModule: ExercisesChapterModule = {
  board: 'cgbse',
  gradeId: 'cgbse-g10',
  subjectId: 'cgbse-g10-math',
  chapterId: HEIGHT_DIST_CHAPTER_ID,
  title: 'Height and Distance',
  subtitle:
    'Angles of elevation and depression, two-triangle setups, and trigonometric applications.',
  mode: 'exercises',
  storageKeyPrefix: HEIGHT_DIST_STORAGE_KEY_PREFIX,
  exercises: HEIGHT_DIST_EXERCISES.map((ex) => {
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
    'cgbse-g10-math-c10-ex1': VERIFIED_HEIGHT_DIST_EX1_QUESTIONS,
  },
};

export default chapterModule;
