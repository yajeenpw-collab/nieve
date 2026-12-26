import {
  SIMILARITY_CHAPTER_ID,
  SIMILARITY_EXERCISES,
  SIMILARITY_STORAGE_KEY_PREFIX,
  VERIFIED_SIMILARITY_EX1_QUESTIONS,
  VERIFIED_SIMILARITY_EX2_QUESTIONS,
  VERIFIED_SIMILARITY_EX3_QUESTIONS,
  VERIFIED_SIMILARITY_EX4_QUESTIONS,
  VERIFIED_SIMILARITY_EX5_QUESTIONS,
} from '../cgbseClass10MathSimilarityData';
import { ExercisesChapterModule } from './types';

const VERIFIED_BY_EXERCISE_ID = {
  'cgbse-g10-math-c11-ex1': VERIFIED_SIMILARITY_EX1_QUESTIONS,
  'cgbse-g10-math-c11-ex2': VERIFIED_SIMILARITY_EX2_QUESTIONS,
  'cgbse-g10-math-c11-ex3': VERIFIED_SIMILARITY_EX3_QUESTIONS,
  'cgbse-g10-math-c11-ex4': VERIFIED_SIMILARITY_EX4_QUESTIONS,
  'cgbse-g10-math-c11-ex5': VERIFIED_SIMILARITY_EX5_QUESTIONS,
};

export const chapterModule: ExercisesChapterModule = {
  board: 'cgbse',
  gradeId: 'cgbse-g10',
  subjectId: 'cgbse-g10-math',
  chapterId: SIMILARITY_CHAPTER_ID,
  title: 'Similarity in Geometrical Shapes',
  subtitle:
    'Scale factors, Basic Proportionality Theorem, similar polygons, triangle areas, and Pythagoras theorem.',
  mode: 'exercises',
  storageKeyPrefix: SIMILARITY_STORAGE_KEY_PREFIX,
  exercises: SIMILARITY_EXERCISES.map((ex) => {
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
    'cgbse-g10-math-c11-ex1': VERIFIED_SIMILARITY_EX1_QUESTIONS,
    'cgbse-g10-math-c11-ex2': VERIFIED_SIMILARITY_EX2_QUESTIONS,
    'cgbse-g10-math-c11-ex3': VERIFIED_SIMILARITY_EX3_QUESTIONS,
    'cgbse-g10-math-c11-ex4': VERIFIED_SIMILARITY_EX4_QUESTIONS,
    'cgbse-g10-math-c11-ex5': VERIFIED_SIMILARITY_EX5_QUESTIONS,
  },
};

export default chapterModule;
