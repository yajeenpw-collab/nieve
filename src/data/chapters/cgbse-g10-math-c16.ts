import {
  DATA_ANALYSIS_CHAPTER_ID,
  DATA_ANALYSIS_EXERCISES,
  DATA_ANALYSIS_STORAGE_KEY_PREFIX,
  VERIFIED_DATA_ANALYSIS_EX1_QUESTIONS,
  VERIFIED_DATA_ANALYSIS_EX2_QUESTIONS,
} from '../cgbseClass10MathDataAnalysisData';
import { ExercisesChapterModule } from './types';

const VERIFIED_BY_EXERCISE_ID = {
  'cgbse-g10-math-c16-ex1': VERIFIED_DATA_ANALYSIS_EX1_QUESTIONS,
  'cgbse-g10-math-c16-ex2': VERIFIED_DATA_ANALYSIS_EX2_QUESTIONS,
};

export const chapterModule: ExercisesChapterModule = {
  board: 'cgbse',
  gradeId: 'cgbse-g10',
  subjectId: 'cgbse-g10-math',
  chapterId: DATA_ANALYSIS_CHAPTER_ID,
  title: 'Data Analysis',
  subtitle:
    'Mean, median, and mode for ungrouped and grouped data, frequency tables, and interpreting conclusions.',
  mode: 'exercises',
  storageKeyPrefix: DATA_ANALYSIS_STORAGE_KEY_PREFIX,
  exercises: DATA_ANALYSIS_EXERCISES.map((ex) => {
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
    'cgbse-g10-math-c16-ex1': VERIFIED_DATA_ANALYSIS_EX1_QUESTIONS,
    'cgbse-g10-math-c16-ex2': VERIFIED_DATA_ANALYSIS_EX2_QUESTIONS,
  },
};

export default chapterModule;
