import {
  COORD_GEOM_CHAPTER_ID,
  COORD_GEOM_EXERCISES,
  COORD_GEOM_STORAGE_KEY_PREFIX,
  VERIFIED_COORD_GEOM_EX1_QUESTIONS,
  VERIFIED_COORD_GEOM_EX2_QUESTIONS,
  VERIFIED_COORD_GEOM_EX3_QUESTIONS,
} from '../cgbseClass10MathCoordGeomData';
import { ExercisesChapterModule } from './types';

const VERIFIED_BY_EXERCISE_ID = {
  'cgbse-g10-math-c6-ex1': VERIFIED_COORD_GEOM_EX1_QUESTIONS,
  'cgbse-g10-math-c6-ex2': VERIFIED_COORD_GEOM_EX2_QUESTIONS,
  'cgbse-g10-math-c6-ex3': VERIFIED_COORD_GEOM_EX3_QUESTIONS,
};

export const chapterModule: ExercisesChapterModule = {
  board: 'cgbse',
  gradeId: 'cgbse-g10',
  subjectId: 'cgbse-g10-math',
  chapterId: COORD_GEOM_CHAPTER_ID,
  title: 'Coordinate Geometry',
  subtitle: 'Cartesian plane, distance formula, equidistant points, slope, and line equations.',
  mode: 'exercises',
  storageKeyPrefix: COORD_GEOM_STORAGE_KEY_PREFIX,
  exercises: COORD_GEOM_EXERCISES.map((ex) => {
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
    'cgbse-g10-math-c6-ex1': VERIFIED_COORD_GEOM_EX1_QUESTIONS,
    'cgbse-g10-math-c6-ex2': VERIFIED_COORD_GEOM_EX2_QUESTIONS,
    'cgbse-g10-math-c6-ex3': VERIFIED_COORD_GEOM_EX3_QUESTIONS,
  },
};

export default chapterModule;
