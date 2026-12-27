import {
  SOLIDS_CHAPTER_ID,
  SOLIDS_EXERCISES,
  SOLIDS_STORAGE_KEY_PREFIX,
  VERIFIED_SOLIDS_EX1_QUESTIONS,
  VERIFIED_SOLIDS_EX2_QUESTIONS,
  VERIFIED_SOLIDS_EX3_QUESTIONS,
  VERIFIED_SOLIDS_EX4_QUESTIONS,
  VERIFIED_SOLIDS_EX5_QUESTIONS,
} from '../cgbseClass10MathSolidsData';
import { ExercisesChapterModule } from './types';

const VERIFIED_BY_EXERCISE_ID = {
  'cgbse-g10-math-c15-ex1': VERIFIED_SOLIDS_EX1_QUESTIONS,
  'cgbse-g10-math-c15-ex2': VERIFIED_SOLIDS_EX2_QUESTIONS,
  'cgbse-g10-math-c15-ex3': VERIFIED_SOLIDS_EX3_QUESTIONS,
  'cgbse-g10-math-c15-ex4': VERIFIED_SOLIDS_EX4_QUESTIONS,
  'cgbse-g10-math-c15-ex5': VERIFIED_SOLIDS_EX5_QUESTIONS,
};

export const chapterModule: ExercisesChapterModule = {
  board: 'cgbse',
  gradeId: 'cgbse-g10',
  subjectId: 'cgbse-g10-math',
  chapterId: SOLIDS_CHAPTER_ID,
  title: 'Surface Area and Volume of Solids',
  subtitle:
    'Diagonals of cubes and cuboids, cylinders, cones, spheres, hemispheres, and combinations of solids.',
  mode: 'exercises',
  storageKeyPrefix: SOLIDS_STORAGE_KEY_PREFIX,
  exercises: SOLIDS_EXERCISES.map((ex) => {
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
    'cgbse-g10-math-c15-ex1': VERIFIED_SOLIDS_EX1_QUESTIONS,
    'cgbse-g10-math-c15-ex2': VERIFIED_SOLIDS_EX2_QUESTIONS,
    'cgbse-g10-math-c15-ex3': VERIFIED_SOLIDS_EX3_QUESTIONS,
    'cgbse-g10-math-c15-ex4': VERIFIED_SOLIDS_EX4_QUESTIONS,
    'cgbse-g10-math-c15-ex5': VERIFIED_SOLIDS_EX5_QUESTIONS,
  },
};

export default chapterModule;
