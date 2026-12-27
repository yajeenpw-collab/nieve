import {
  PROOFS_CHAPTER_ID,
  PROOFS_EXERCISES,
  PROOFS_STORAGE_KEY_PREFIX,
  VERIFIED_PROOFS_EX1_QUESTIONS,
  VERIFIED_PROOFS_EX2_QUESTIONS,
  VERIFIED_PROOFS_EX3_QUESTIONS,
} from '../cgbseClass10MathProofsData';
import { ExercisesChapterModule } from './types';

const VERIFIED_BY_EXERCISE_ID = {
  'cgbse-g10-math-c14-ex1': VERIFIED_PROOFS_EX1_QUESTIONS,
  'cgbse-g10-math-c14-ex2': VERIFIED_PROOFS_EX2_QUESTIONS,
  'cgbse-g10-math-c14-ex3': VERIFIED_PROOFS_EX3_QUESTIONS,
};

export const chapterModule: ExercisesChapterModule = {
  board: 'cgbse',
  gradeId: 'cgbse-g10',
  subjectId: 'cgbse-g10-math',
  chapterId: PROOFS_CHAPTER_ID,
  title: 'Proof of Mathematical Statements',
  subtitle:
    'Mathematical statements, axioms, counterexamples, logical implications, negations, and deductive algebraic proofs.',
  mode: 'exercises',
  storageKeyPrefix: PROOFS_STORAGE_KEY_PREFIX,
  exercises: PROOFS_EXERCISES.map((ex) => {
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
    'cgbse-g10-math-c14-ex1': VERIFIED_PROOFS_EX1_QUESTIONS,
    'cgbse-g10-math-c14-ex2': VERIFIED_PROOFS_EX2_QUESTIONS,
    'cgbse-g10-math-c14-ex3': VERIFIED_PROOFS_EX3_QUESTIONS,
  },
};

export default chapterModule;
