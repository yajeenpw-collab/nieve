import {
  GRAPHS_CHAPTER_ID,
  GRAPHS_EXERCISES,
  GRAPHS_STORAGE_KEY_PREFIX,
  VERIFIED_GRAPHS_EX1_QUESTIONS,
} from '../cgbseClass10MathGraphsData';
import { ExercisesChapterModule } from './types';

const VERIFIED_BY_EXERCISE_ID = {
  'cgbse-g10-math-c7-ex1': VERIFIED_GRAPHS_EX1_QUESTIONS,
};

export const chapterModule: ExercisesChapterModule = {
  board: 'cgbse',
  gradeId: 'cgbse-g10',
  subjectId: 'cgbse-g10-math',
  chapterId: GRAPHS_CHAPTER_ID,
  title: 'Graphs',
  subtitle: 'Linear and non-linear graphs, constant slope, parabolas, and reading real-life graphs.',
  mode: 'exercises',
  storageKeyPrefix: GRAPHS_STORAGE_KEY_PREFIX,
  exercises: GRAPHS_EXERCISES.map((ex) => {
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
    'cgbse-g10-math-c7-ex1': VERIFIED_GRAPHS_EX1_QUESTIONS,
  },
};

export default chapterModule;
