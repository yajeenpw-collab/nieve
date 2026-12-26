import {
  CIRCLES_CHAPTER_ID,
  CIRCLES_EXERCISES,
  CIRCLES_STORAGE_KEY_PREFIX,
  VERIFIED_CIRCLES_EX1_QUESTIONS,
  VERIFIED_CIRCLES_EX2_QUESTIONS,
  VERIFIED_CIRCLES_EX3_QUESTIONS,
  VERIFIED_CIRCLES_EX4_QUESTIONS,
  VERIFIED_CIRCLES_EX5_QUESTIONS,
} from '../cgbseClass10MathCirclesData';
import { ExercisesChapterModule } from './types';

const VERIFIED_BY_EXERCISE_ID = {
  'cgbse-g10-math-c12-ex1': VERIFIED_CIRCLES_EX1_QUESTIONS,
  'cgbse-g10-math-c12-ex2': VERIFIED_CIRCLES_EX2_QUESTIONS,
  'cgbse-g10-math-c12-ex3': VERIFIED_CIRCLES_EX3_QUESTIONS,
  'cgbse-g10-math-c12-ex4': VERIFIED_CIRCLES_EX4_QUESTIONS,
  'cgbse-g10-math-c12-ex5': VERIFIED_CIRCLES_EX5_QUESTIONS,
};

export const chapterModule: ExercisesChapterModule = {
  board: 'cgbse',
  gradeId: 'cgbse-g10',
  subjectId: 'cgbse-g10-math',
  chapterId: CIRCLES_CHAPTER_ID,
  title: 'Circle and Tangents',
  subtitle:
    'Chords, equidistance from the centre, arc/inscribed angles, cyclic quadrilaterals, and tangents.',
  mode: 'exercises',
  storageKeyPrefix: CIRCLES_STORAGE_KEY_PREFIX,
  exercises: CIRCLES_EXERCISES.map((ex) => {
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
    'cgbse-g10-math-c12-ex1': VERIFIED_CIRCLES_EX1_QUESTIONS,
    'cgbse-g10-math-c12-ex2': VERIFIED_CIRCLES_EX2_QUESTIONS,
    'cgbse-g10-math-c12-ex3': VERIFIED_CIRCLES_EX3_QUESTIONS,
    'cgbse-g10-math-c12-ex4': VERIFIED_CIRCLES_EX4_QUESTIONS,
    'cgbse-g10-math-c12-ex5': VERIFIED_CIRCLES_EX5_QUESTIONS,
  },
};

export default chapterModule;
