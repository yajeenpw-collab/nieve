import {
  CONSTRUCTIONS_CHAPTER_ID,
  CONSTRUCTIONS_EXERCISES,
  CONSTRUCTIONS_STORAGE_KEY_PREFIX,
  VERIFIED_CONSTRUCTIONS_EX1_QUESTIONS,
  VERIFIED_CONSTRUCTIONS_EX2_QUESTIONS,
  VERIFIED_CONSTRUCTIONS_EX3_QUESTIONS,
} from '../cgbseClass10MathConstructionsData';
import { ExercisesChapterModule } from './types';

const VERIFIED_BY_EXERCISE_ID = {
  'cgbse-g10-math-c13-ex1': VERIFIED_CONSTRUCTIONS_EX1_QUESTIONS,
  'cgbse-g10-math-c13-ex2': VERIFIED_CONSTRUCTIONS_EX2_QUESTIONS,
  'cgbse-g10-math-c13-ex3': VERIFIED_CONSTRUCTIONS_EX3_QUESTIONS,
};

export const chapterModule: ExercisesChapterModule = {
  board: 'cgbse',
  gradeId: 'cgbse-g10',
  subjectId: 'cgbse-g10-math',
  chapterId: CONSTRUCTIONS_CHAPTER_ID,
  title: 'Geometrical Constructions',
  subtitle:
    'Compass transfer, angle bisection, similar triangles by scale factor, perpendiculars, quadrilaterals, incircle, and circumcircle.',
  mode: 'exercises',
  storageKeyPrefix: CONSTRUCTIONS_STORAGE_KEY_PREFIX,
  exercises: CONSTRUCTIONS_EXERCISES.map((ex) => {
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
    'cgbse-g10-math-c13-ex1': VERIFIED_CONSTRUCTIONS_EX1_QUESTIONS,
    'cgbse-g10-math-c13-ex2': VERIFIED_CONSTRUCTIONS_EX2_QUESTIONS,
    'cgbse-g10-math-c13-ex3': VERIFIED_CONSTRUCTIONS_EX3_QUESTIONS,
  },
};

export default chapterModule;
