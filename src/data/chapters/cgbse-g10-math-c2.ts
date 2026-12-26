import {
  LINEAR_EQ_CHAPTER_ID,
  LINEAR_EQ_EXERCISES,
  LINEAR_EQ_STORAGE_KEY_PREFIX,
  VERIFIED_LINEAR_EQ_EX1_QUESTIONS,
  VERIFIED_LINEAR_EQ_EX2_QUESTIONS,
  VERIFIED_LINEAR_EQ_EX3_QUESTIONS,
} from '../cgbseClass10MathLinearEqData';
import { ExercisesChapterModule } from './types';

const VERIFIED_BY_EXERCISE_ID = {
  'cgbse-g10-math-c2-ex1': VERIFIED_LINEAR_EQ_EX1_QUESTIONS,
  'cgbse-g10-math-c2-ex2': VERIFIED_LINEAR_EQ_EX2_QUESTIONS,
  'cgbse-g10-math-c2-ex3': VERIFIED_LINEAR_EQ_EX3_QUESTIONS,
};

export const chapterModule: ExercisesChapterModule = {
  board: 'cgbse',
  gradeId: 'cgbse-g10',
  subjectId: 'cgbse-g10-math',
  chapterId: LINEAR_EQ_CHAPTER_ID,
  title: 'Linear Equations in Two Variables',
  subtitle: 'Forming linear equations, graphical solutions, and solvability conditions.',
  mode: 'exercises',
  storageKeyPrefix: LINEAR_EQ_STORAGE_KEY_PREFIX,
  exercises: LINEAR_EQ_EXERCISES.map((ex) => {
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
    'cgbse-g10-math-c2-ex1': VERIFIED_LINEAR_EQ_EX1_QUESTIONS,
    'cgbse-g10-math-c2-ex2': VERIFIED_LINEAR_EQ_EX2_QUESTIONS,
    'cgbse-g10-math-c2-ex3': VERIFIED_LINEAR_EQ_EX3_QUESTIONS,
  },
};

export default chapterModule;
