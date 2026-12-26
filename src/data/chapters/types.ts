import { BoardType } from '../../context/UserPreferencesContext';
import { ChapterTextbookContent } from '../../types/academic';
import {
  InteractiveExerciseQuestion,
  PolynomialExerciseInfo,
} from '../cgbseClass10MathPolynomialsData';

export type ChapterStudyMode = 'exercises' | 'textbook-qa';

export interface ChapterModuleBase {
  board: BoardType;
  gradeId: string;
  subjectId: string;
  chapterId: string;
  title: string;
  subtitle?: string;
  mode: ChapterStudyMode;
}

export interface ChapterExerciseSummary extends PolynomialExerciseInfo {
  questionCount: number;
  isReady: boolean;
}

export interface ExercisesChapterModule extends ChapterModuleBase {
  mode: 'exercises';
  storageKeyPrefix?: string;
  exercises: ChapterExerciseSummary[];
  verifiedQuestionsByExerciseId: Record<string, InteractiveExerciseQuestion[]>;
}

export interface TextbookQAChapterModule extends ChapterModuleBase {
  mode: 'textbook-qa';
  poet?: string;
  author?: string;
  content: ChapterTextbookContent;
}

export type ChapterModule = ExercisesChapterModule | TextbookQAChapterModule;
