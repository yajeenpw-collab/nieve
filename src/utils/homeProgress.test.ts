import { describe, it, beforeEach, afterEach } from 'node:test';
import assert from 'node:assert/strict';
import {
  CGBSE_CLASS_10_GRADE,
  formatBoardClassLabel,
  getPolynomialsEx1ResumeTarget,
  getRealExercise1Progress,
  getRealExercise2Progress,
  getRealExercise3Progress,
  getRealExercise4Progress,
  getRealLinearEqEx1Progress,
  getRealLinearEqEx2Progress,
  getRealLinearEqEx3Progress,
  getRealQuadraticEqEx1Progress,
  getRealQuadraticEqEx2Progress,
  getRealQuadraticEqEx3Progress,
  getRealQuadraticEqEx4Progress,
  getRealQuadraticEqEx5Progress,
  getRealArithmeticProgEx1Progress,
  getRealArithmeticProgEx2Progress,
  getRealArithmeticProgEx3Progress,
  getRealRatioPropEx1Progress,
  getRealRatioPropEx2Progress,
  getRealRatioPropEx3Progress,
  getRealCoordGeomEx1Progress,
  getRealCoordGeomEx2Progress,
  getRealCoordGeomEx3Progress,
  getRealGraphsEx1Progress,
  getRealBankingTaxEx1Progress,
  getRealBankingTaxEx2Progress,
  getRealTrigoEx1Progress,
  getRealTrigoEx2Progress,
  getRealTrigoEx3Progress,
  getRealHeightDistEx1Progress,
  getRealSimilarityEx1Progress,
  getRealSimilarityEx2Progress,
  getRealSimilarityEx3Progress,
  getRealSimilarityEx4Progress,
  getRealSimilarityEx5Progress,
  getRealCirclesEx1Progress,
  getRealCirclesEx2Progress,
  getRealCirclesEx3Progress,
  getRealCirclesEx4Progress,
  getRealCirclesEx5Progress,
  getRealConstructionsEx1Progress,
  getRealConstructionsEx2Progress,
  getRealConstructionsEx3Progress,
  getRealProofsEx1Progress,
  getRealProofsEx2Progress,
  getRealProofsEx3Progress,
  getRealSolidsEx1Progress,
  getRealSolidsEx2Progress,
  getRealSolidsEx3Progress,
  getRealSolidsEx4Progress,
  getRealSolidsEx5Progress,
  getRealDataAnalysisEx1Progress,
  getRealDataAnalysisEx2Progress,
  migrateLegacyArithmeticProgEx2Storage,
  hasLiveSubjectContent,
} from './homeProgress';
import {
  submitDivisionAttempt,
  submitExerciseAttempt,
} from '../data/cgbseClass10MathPolynomialsData';
import {
  LINEAR_EQ_STORAGE_KEY_PREFIX,
  VERIFIED_LINEAR_EQ_EX1_QUESTIONS,
  VERIFIED_LINEAR_EQ_EX2_QUESTIONS,
  VERIFIED_LINEAR_EQ_EX3_QUESTIONS,
} from '../data/cgbseClass10MathLinearEqData';
import {
  QUADRATIC_EQ_STORAGE_KEY_PREFIX,
  VERIFIED_QUADRATIC_EQ_EX1_QUESTIONS,
  VERIFIED_QUADRATIC_EQ_EX2_QUESTIONS,
  VERIFIED_QUADRATIC_EQ_EX3_QUESTIONS,
  VERIFIED_QUADRATIC_EQ_EX4_QUESTIONS,
  VERIFIED_QUADRATIC_EQ_EX5_QUESTIONS,
} from '../data/cgbseClass10MathQuadraticEqData';
import {
  ARITHMETIC_PROG_STORAGE_KEY_PREFIX,
  VERIFIED_ARITHMETIC_PROG_EX1_QUESTIONS,
  VERIFIED_ARITHMETIC_PROG_EX2_QUESTIONS,
  VERIFIED_ARITHMETIC_PROG_EX3_QUESTIONS,
} from '../data/cgbseClass10MathArithmeticProgData';
import {
  RATIO_PROP_STORAGE_KEY_PREFIX,
  VERIFIED_RATIO_PROP_EX1_QUESTIONS,
  VERIFIED_RATIO_PROP_EX2_QUESTIONS,
  VERIFIED_RATIO_PROP_EX3_QUESTIONS,
} from '../data/cgbseClass10MathRatioPropData';
import {
  COORD_GEOM_STORAGE_KEY_PREFIX,
  VERIFIED_COORD_GEOM_EX1_QUESTIONS,
  VERIFIED_COORD_GEOM_EX2_QUESTIONS,
  VERIFIED_COORD_GEOM_EX3_QUESTIONS,
} from '../data/cgbseClass10MathCoordGeomData';
import {
  GRAPHS_STORAGE_KEY_PREFIX,
  VERIFIED_GRAPHS_EX1_QUESTIONS,
} from '../data/cgbseClass10MathGraphsData';
import {
  BANKING_TAX_STORAGE_KEY_PREFIX,
  VERIFIED_BANKING_TAX_EX1_QUESTIONS,
  VERIFIED_BANKING_TAX_EX2_QUESTIONS,
} from '../data/cgbseClass10MathBankingTaxData';
import {
  TRIGO_STORAGE_KEY_PREFIX,
  VERIFIED_TRIGO_EX1_QUESTIONS,
  VERIFIED_TRIGO_EX2_QUESTIONS,
  VERIFIED_TRIGO_EX3_QUESTIONS,
} from '../data/cgbseClass10MathTrigoData';
import {
  HEIGHT_DIST_STORAGE_KEY_PREFIX,
  VERIFIED_HEIGHT_DIST_EX1_QUESTIONS,
} from '../data/cgbseClass10MathHeightDistData';
import {
  SIMILARITY_STORAGE_KEY_PREFIX,
  VERIFIED_SIMILARITY_EX1_QUESTIONS,
  VERIFIED_SIMILARITY_EX2_QUESTIONS,
  VERIFIED_SIMILARITY_EX3_QUESTIONS,
  VERIFIED_SIMILARITY_EX4_QUESTIONS,
  VERIFIED_SIMILARITY_EX5_QUESTIONS,
} from '../data/cgbseClass10MathSimilarityData';
import {
  CIRCLES_STORAGE_KEY_PREFIX,
  VERIFIED_CIRCLES_EX1_QUESTIONS,
  VERIFIED_CIRCLES_EX2_QUESTIONS,
  VERIFIED_CIRCLES_EX3_QUESTIONS,
  VERIFIED_CIRCLES_EX4_QUESTIONS,
  VERIFIED_CIRCLES_EX5_QUESTIONS,
} from '../data/cgbseClass10MathCirclesData';
import {
  CONSTRUCTIONS_STORAGE_KEY_PREFIX,
  VERIFIED_CONSTRUCTIONS_EX1_QUESTIONS,
  VERIFIED_CONSTRUCTIONS_EX2_QUESTIONS,
  VERIFIED_CONSTRUCTIONS_EX3_QUESTIONS,
} from '../data/cgbseClass10MathConstructionsData';
import {
  PROOFS_STORAGE_KEY_PREFIX,
  VERIFIED_PROOFS_EX1_QUESTIONS,
  VERIFIED_PROOFS_EX2_QUESTIONS,
  VERIFIED_PROOFS_EX3_QUESTIONS,
} from '../data/cgbseClass10MathProofsData';
import {
  SOLIDS_STORAGE_KEY_PREFIX,
  VERIFIED_SOLIDS_EX1_QUESTIONS,
  VERIFIED_SOLIDS_EX2_QUESTIONS,
  VERIFIED_SOLIDS_EX3_QUESTIONS,
  VERIFIED_SOLIDS_EX4_QUESTIONS,
  VERIFIED_SOLIDS_EX5_QUESTIONS,
} from '../data/cgbseClass10MathSolidsData';
import {
  DATA_ANALYSIS_STORAGE_KEY_PREFIX,
  VERIFIED_DATA_ANALYSIS_EX1_QUESTIONS,
  VERIFIED_DATA_ANALYSIS_EX2_QUESTIONS,
} from '../data/cgbseClass10MathDataAnalysisData';
import { submitModuleExerciseAttempt } from './exerciseStorage';

class MemoryStorage implements Storage {
  private store = new Map<string, string>();
  get length(): number {
    return this.store.size;
  }
  clear(): void {
    this.store.clear();
  }
  getItem(key: string): string | null {
    return this.store.has(key) ? this.store.get(key)! : null;
  }
  key(index: number): string | null {
    return Array.from(this.store.keys())[index] ?? null;
  }
  removeItem(key: string): void {
    this.store.delete(key);
  }
  setItem(key: string, value: string): void {
    this.store.set(key, String(value));
  }
}

describe('homeProgress utilities', () => {
  const originalLocalStorage = globalThis.localStorage;

  beforeEach(() => {
    Object.defineProperty(globalThis, 'localStorage', {
      value: new MemoryStorage(),
      configurable: true,
      writable: true,
    });
  });

  afterEach(() => {
    Object.defineProperty(globalThis, 'localStorage', {
      value: originalLocalStorage,
      configurable: true,
      writable: true,
    });
  });

  it('flags only CGBSE live-content subjects and stays isolated for CBSE', () => {
    assert.equal(hasLiveSubjectContent('cgbse-g10-math', 'cgbse'), true);
    assert.equal(hasLiveSubjectContent('cgbse-g10-hin', 'cgbse'), true);
    assert.equal(hasLiveSubjectContent('cgbse-g10-sci', 'cgbse'), false);
    assert.equal(hasLiveSubjectContent('cgbse-g10-math', 'cbse'), false);
    assert.equal(hasLiveSubjectContent('cbse-g10-math', 'cbse'), false);
  });

  it('reads real persisted Polynomials Exercise 1 progress strictly for CGBSE Class 10', () => {
    assert.equal(getRealExercise1Progress('cbse', CGBSE_CLASS_10_GRADE), null);
    assert.equal(getRealExercise1Progress('cgbse', null), null);

    const initial = getRealExercise1Progress('cgbse', CGBSE_CLASS_10_GRADE);
    assert.ok(initial);
    assert.equal(initial.hasStarted, false);
    assert.equal(initial.solvedCount, 0);
    assert.equal(initial.totalQuestions, 12);

    // Record one real correct division submission (Q1)
    submitDivisionAttempt('cgbse-g10-math-c1-ex1', 'cgbse-g10-math-c1-ex1-q1', 'x - 2', '3');

    const afterOne = getRealExercise1Progress('cgbse', CGBSE_CLASS_10_GRADE);
    assert.ok(afterOne);
    assert.equal(afterOne.hasStarted, true);
    assert.equal(afterOne.solvedCount, 1);
    assert.equal(afterOne.totalQuestions, 12);
    assert.equal(afterOne.attemptedCount, 1);
    assert.equal(afterOne.isComplete, false);

    // Record a real non-division submission (Q10 verify-boolean)
    submitExerciseAttempt('cgbse-g10-math-c1-ex1', 'cgbse-g10-math-c1-ex1-q10', {
      questionType: 'verify-boolean',
      choice: 'no',
      remainder: '-3',
    });

    const afterTwo = getRealExercise1Progress('cgbse', CGBSE_CLASS_10_GRADE);
    assert.ok(afterTwo);
    assert.equal(afterTwo.solvedCount, 2);
    assert.equal(afterTwo.totalQuestions, 12);
    assert.equal(afterTwo.attemptedCount, 2);
    assert.equal(afterTwo.isComplete, false);
  });

  it('provides valid Polynomials Exercise 1 resume target and clean board/class labels', () => {
    const target = getPolynomialsEx1ResumeTarget();
    assert.ok(target);
    assert.equal(target.grade.id, 'cgbse-g10');
    assert.equal(target.subject.id, 'cgbse-g10-math');
    assert.equal(target.chapter.id, 'cgbse-g10-math-c1');
    assert.equal(target.topic.id, 'cgbse-g10-math-c1-ex1');

    assert.equal(formatBoardClassLabel('cgbse', CGBSE_CLASS_10_GRADE), 'CGBSE · Class 10');
    assert.equal(formatBoardClassLabel('cbse', null), 'CBSE · No class selected');
  });

  it('persists Exercise 2 progress under its own localStorage key without affecting Exercise 1', () => {
    assert.equal(getRealExercise2Progress('cbse', CGBSE_CLASS_10_GRADE), null);

    // Seed Exercise 1 with 1 solved question
    submitDivisionAttempt('cgbse-g10-math-c1-ex1', 'cgbse-g10-math-c1-ex1-q1', 'x - 2', '3');
    const ex1Before = getRealExercise1Progress('cgbse', CGBSE_CLASS_10_GRADE);
    const ex2Initial = getRealExercise2Progress('cgbse', CGBSE_CLASS_10_GRADE);
    assert.ok(ex1Before && ex2Initial);
    assert.equal(ex1Before.solvedCount, 1);
    assert.equal(ex1Before.totalQuestions, 12);
    assert.equal(ex2Initial.solvedCount, 0);
    assert.equal(ex2Initial.totalQuestions, 17);

    // Submit Exercise 2 Q1(ii) fraction and Q2(i) Factor Theorem
    submitExerciseAttempt('cgbse-g10-math-c1-ex2', 'cgbse-g10-math-c1-ex2-q1-2', {
      questionType: 'expression',
      answer: '51 / 8',
    });
    submitExerciseAttempt('cgbse-g10-math-c1-ex2', 'cgbse-g10-math-c1-ex2-q2-1', {
      questionType: 'verify-boolean',
      choice: 'yes',
      remainder: '0',
    });

    const ex1After = getRealExercise1Progress('cgbse', CGBSE_CLASS_10_GRADE);
    const ex2After = getRealExercise2Progress('cgbse', CGBSE_CLASS_10_GRADE);
    assert.ok(ex1After && ex2After);
    assert.equal(ex1After.solvedCount, 1);
    assert.equal(ex1After.totalQuestions, 12);
    assert.equal(ex2After.solvedCount, 2);
    assert.equal(ex2After.totalQuestions, 17);
    assert.equal(ex2After.attemptedCount, 2);
    assert.ok(
      globalThis.localStorage.getItem(
        'nieve_cgbse_g10_math_polynomials_questions_cgbse-g10-math-c1-ex2'
      )
    );
  });

  it('persists Exercise 3 progress under its own localStorage key without affecting Exercise 1 or Exercise 2', () => {
    assert.equal(getRealExercise3Progress('cbse', CGBSE_CLASS_10_GRADE), null);

    submitDivisionAttempt('cgbse-g10-math-c1-ex1', 'cgbse-g10-math-c1-ex1-q1', 'x - 2', '3');
    submitExerciseAttempt('cgbse-g10-math-c1-ex2', 'cgbse-g10-math-c1-ex2-q1-1', {
      questionType: 'expression',
      answer: '15',
    });

    const ex3Initial = getRealExercise3Progress('cgbse', CGBSE_CLASS_10_GRADE);
    assert.ok(ex3Initial);
    assert.equal(ex3Initial.solvedCount, 0);
    assert.equal(ex3Initial.totalQuestions, 12);

    // Submit Exercise 3 Q1 (reversed factor order) and Q6 (MCQ option A)
    submitExerciseAttempt('cgbse-g10-math-c1-ex3', 'cgbse-g10-math-c1-ex3-q1', {
      questionType: 'expression',
      answer: '(x + 1)(x - 4)',
    });
    submitExerciseAttempt('cgbse-g10-math-c1-ex3', 'cgbse-g10-math-c1-ex3-q6', {
      questionType: 'mcq',
      selectedOptionId: 'opt-a',
    });

    const ex1After = getRealExercise1Progress('cgbse', CGBSE_CLASS_10_GRADE);
    const ex2After = getRealExercise2Progress('cgbse', CGBSE_CLASS_10_GRADE);
    const ex3After = getRealExercise3Progress('cgbse', CGBSE_CLASS_10_GRADE);
    assert.ok(ex1After && ex2After && ex3After);
    assert.equal(ex1After.solvedCount, 1);
    assert.equal(ex1After.totalQuestions, 12);
    assert.equal(ex2After.solvedCount, 1);
    assert.equal(ex2After.totalQuestions, 17);
    assert.equal(ex3After.solvedCount, 2);
    assert.equal(ex3After.totalQuestions, 12);
    assert.equal(ex3After.attemptedCount, 2);
    assert.ok(
      globalThis.localStorage.getItem(
        'nieve_cgbse_g10_math_polynomials_questions_cgbse-g10-math-c1-ex3'
      )
    );
  });

  it('persists Exercise 4 progress under its own localStorage key without affecting Exercises 1-3', () => {
    assert.equal(getRealExercise4Progress('cbse', CGBSE_CLASS_10_GRADE), null);

    submitDivisionAttempt('cgbse-g10-math-c1-ex1', 'cgbse-g10-math-c1-ex1-q1', 'x - 2', '3');
    submitExerciseAttempt('cgbse-g10-math-c1-ex2', 'cgbse-g10-math-c1-ex2-q1-1', {
      questionType: 'expression',
      answer: '15',
    });
    submitExerciseAttempt('cgbse-g10-math-c1-ex3', 'cgbse-g10-math-c1-ex3-q1', {
      questionType: 'expression',
      answer: '(x - 4)(x + 1)',
    });

    const ex4Initial = getRealExercise4Progress('cgbse', CGBSE_CLASS_10_GRADE);
    assert.ok(ex4Initial);
    assert.equal(ex4Initial.solvedCount, 0);
    assert.equal(ex4Initial.totalQuestions, 10);

    // Submit Exercise 4 Q1(i) comma-separated and Q2(iv) unnormalized fraction signs
    submitExerciseAttempt('cgbse-g10-math-c1-ex4', 'cgbse-g10-math-c1-ex4-q1-1', {
      questionType: 'expression',
      answer: 'x - 3, x - 4',
    });
    submitExerciseAttempt('cgbse-g10-math-c1-ex4', 'cgbse-g10-math-c1-ex4-q2-4', {
      questionType: 'dual-input',
      valueA: '-3/-5',
      valueB: '4/-5',
    });

    const ex1After = getRealExercise1Progress('cgbse', CGBSE_CLASS_10_GRADE);
    const ex2After = getRealExercise2Progress('cgbse', CGBSE_CLASS_10_GRADE);
    const ex3After = getRealExercise3Progress('cgbse', CGBSE_CLASS_10_GRADE);
    const ex4After = getRealExercise4Progress('cgbse', CGBSE_CLASS_10_GRADE);
    assert.ok(ex1After && ex2After && ex3After && ex4After);
    assert.equal(ex1After.solvedCount, 1);
    assert.equal(ex2After.solvedCount, 1);
    assert.equal(ex3After.solvedCount, 1);
    assert.equal(ex4After.solvedCount, 2);
    assert.equal(ex4After.totalQuestions, 10);
    assert.equal(ex4After.attemptedCount, 2);
    assert.ok(
      globalThis.localStorage.getItem(
        'nieve_cgbse_g10_math_polynomials_questions_cgbse-g10-math-c1-ex4'
      )
    );
  });

  it('persists Chapter 2 Linear Equations Exercise 1 progress under its own key without affecting Ch. 1', () => {
    assert.equal(getRealLinearEqEx1Progress('cbse', CGBSE_CLASS_10_GRADE), null);

    submitDivisionAttempt('cgbse-g10-math-c1-ex1', 'cgbse-g10-math-c1-ex1-q1', 'x - 2', '3');

    const initial = getRealLinearEqEx1Progress('cgbse', CGBSE_CLASS_10_GRADE);
    assert.ok(initial);
    assert.equal(initial.hasStarted, false);
    assert.equal(initial.solvedCount, 0);
    assert.equal(initial.totalQuestions, 9);

    submitModuleExerciseAttempt(
      LINEAR_EQ_STORAGE_KEY_PREFIX,
      'cgbse-g10-math-c2-ex1',
      VERIFIED_LINEAR_EQ_EX1_QUESTIONS,
      'cgbse-g10-math-c2-ex1-q1-2',
      {
        questionType: 'dual-input',
        valueA: 'y + x = 16',
        valueB: 'x - y = 8',
      }
    );
    submitModuleExerciseAttempt(
      LINEAR_EQ_STORAGE_KEY_PREFIX,
      'cgbse-g10-math-c2-ex1',
      VERIFIED_LINEAR_EQ_EX1_QUESTIONS,
      'cgbse-g10-math-c2-ex1-q2-1',
      {
        questionType: 'dual-input',
        valueA: '2',
        valueB: '3',
      }
    );

    const ch1After = getRealExercise1Progress('cgbse', CGBSE_CLASS_10_GRADE);
    const ch2After = getRealLinearEqEx1Progress('cgbse', CGBSE_CLASS_10_GRADE);
    assert.ok(ch1After && ch2After);
    assert.equal(ch1After.solvedCount, 1);
    assert.equal(ch1After.totalQuestions, 12);
    assert.equal(ch2After.hasStarted, true);
    assert.equal(ch2After.solvedCount, 2);
    assert.equal(ch2After.totalQuestions, 9);
    assert.equal(ch2After.attemptedCount, 2);
    assert.ok(
      globalThis.localStorage.getItem(
        'nieve_cgbse_g10_math_linear_eq_questions_cgbse-g10-math-c2-ex1'
      )
    );
  });

  it('persists Chapter 2 Linear Equations Exercise 2 progress under its own key without affecting Ch. 1 or Ch. 2 Ex. 1', () => {
    assert.equal(getRealLinearEqEx2Progress('cbse', CGBSE_CLASS_10_GRADE), null);

    submitDivisionAttempt('cgbse-g10-math-c1-ex1', 'cgbse-g10-math-c1-ex1-q1', 'x - 2', '3');
    submitModuleExerciseAttempt(
      LINEAR_EQ_STORAGE_KEY_PREFIX,
      'cgbse-g10-math-c2-ex1',
      VERIFIED_LINEAR_EQ_EX1_QUESTIONS,
      'cgbse-g10-math-c2-ex1-q2-1',
      { questionType: 'dual-input', valueA: '2', valueB: '3' }
    );

    const initial = getRealLinearEqEx2Progress('cgbse', CGBSE_CLASS_10_GRADE);
    assert.ok(initial);
    assert.equal(initial.hasStarted, false);
    assert.equal(initial.solvedCount, 0);
    assert.equal(initial.totalQuestions, 28);

    submitModuleExerciseAttempt(
      LINEAR_EQ_STORAGE_KEY_PREFIX,
      'cgbse-g10-math-c2-ex2',
      VERIFIED_LINEAR_EQ_EX2_QUESTIONS,
      'cgbse-g10-math-c2-ex2-q1-3',
      { questionType: 'mcq', selectedOptionId: 'opt-c' }
    );
    submitModuleExerciseAttempt(
      LINEAR_EQ_STORAGE_KEY_PREFIX,
      'cgbse-g10-math-c2-ex2',
      VERIFIED_LINEAR_EQ_EX2_QUESTIONS,
      'cgbse-g10-math-c2-ex2-q4-3',
      { questionType: 'dual-input', valueA: '11/10', valueB: '1/5' }
    );
    submitModuleExerciseAttempt(
      LINEAR_EQ_STORAGE_KEY_PREFIX,
      'cgbse-g10-math-c2-ex2',
      VERIFIED_LINEAR_EQ_EX2_QUESTIONS,
      'cgbse-g10-math-c2-ex2-q5',
      { questionType: 'expression', answer: '43.80' }
    );

    const ch1After = getRealExercise1Progress('cgbse', CGBSE_CLASS_10_GRADE);
    const ex1After = getRealLinearEqEx1Progress('cgbse', CGBSE_CLASS_10_GRADE);
    const ex2After = getRealLinearEqEx2Progress('cgbse', CGBSE_CLASS_10_GRADE);
    assert.ok(ch1After && ex1After && ex2After);
    assert.equal(ch1After.solvedCount, 1);
    assert.equal(ex1After.solvedCount, 1);
    assert.equal(ex1After.totalQuestions, 9);
    assert.equal(ex2After.hasStarted, true);
    assert.equal(ex2After.solvedCount, 3);
    assert.equal(ex2After.totalQuestions, 28);
    assert.equal(ex2After.attemptedCount, 3);
    assert.ok(
      globalThis.localStorage.getItem(
        'nieve_cgbse_g10_math_linear_eq_questions_cgbse-g10-math-c2-ex2'
      )
    );
  });

  it('persists Chapter 2 Linear Equations Exercise 3 progress under its own key without affecting Ch. 1 or Ch. 2 Ex. 1-2', () => {
    assert.equal(getRealLinearEqEx3Progress('cbse', CGBSE_CLASS_10_GRADE), null);

    submitDivisionAttempt('cgbse-g10-math-c1-ex1', 'cgbse-g10-math-c1-ex1-q1', 'x - 2', '3');
    submitModuleExerciseAttempt(
      LINEAR_EQ_STORAGE_KEY_PREFIX,
      'cgbse-g10-math-c2-ex1',
      VERIFIED_LINEAR_EQ_EX1_QUESTIONS,
      'cgbse-g10-math-c2-ex1-q2-1',
      { questionType: 'dual-input', valueA: '2', valueB: '3' }
    );
    submitModuleExerciseAttempt(
      LINEAR_EQ_STORAGE_KEY_PREFIX,
      'cgbse-g10-math-c2-ex2',
      VERIFIED_LINEAR_EQ_EX2_QUESTIONS,
      'cgbse-g10-math-c2-ex2-q5',
      { questionType: 'expression', answer: '43.80' }
    );

    const initial = getRealLinearEqEx3Progress('cgbse', CGBSE_CLASS_10_GRADE);
    assert.ok(initial);
    assert.equal(initial.hasStarted, false);
    assert.equal(initial.solvedCount, 0);
    assert.equal(initial.totalQuestions, 16);

    submitModuleExerciseAttempt(
      LINEAR_EQ_STORAGE_KEY_PREFIX,
      'cgbse-g10-math-c2-ex3',
      VERIFIED_LINEAR_EQ_EX3_QUESTIONS,
      'cgbse-g10-math-c2-ex3-q3-2',
      { questionType: 'expression', answer: '-6' }
    );
    submitModuleExerciseAttempt(
      LINEAR_EQ_STORAGE_KEY_PREFIX,
      'cgbse-g10-math-c2-ex3',
      VERIFIED_LINEAR_EQ_EX3_QUESTIONS,
      'cgbse-g10-math-c2-ex3-q5-2',
      { questionType: 'expression', answer: '10/-3' }
    );

    const ch1After = getRealExercise1Progress('cgbse', CGBSE_CLASS_10_GRADE);
    const ex1After = getRealLinearEqEx1Progress('cgbse', CGBSE_CLASS_10_GRADE);
    const ex2After = getRealLinearEqEx2Progress('cgbse', CGBSE_CLASS_10_GRADE);
    const ex3After = getRealLinearEqEx3Progress('cgbse', CGBSE_CLASS_10_GRADE);
    assert.ok(ch1After && ex1After && ex2After && ex3After);
    assert.equal(ch1After.solvedCount, 1);
    assert.equal(ex1After.solvedCount, 1);
    assert.equal(ex2After.solvedCount, 1);
    assert.equal(ex3After.hasStarted, true);
    assert.equal(ex3After.solvedCount, 2);
    assert.equal(ex3After.totalQuestions, 16);
    assert.equal(ex3After.attemptedCount, 2);
    assert.ok(
      globalThis.localStorage.getItem(
        'nieve_cgbse_g10_math_linear_eq_questions_cgbse-g10-math-c2-ex3'
      )
    );
  });

  it('persists Chapter 3 Quadratic Equations Exercise 1 progress under its own key without affecting Ch. 1 or Ch. 2', () => {
    assert.equal(getRealQuadraticEqEx1Progress('cbse', CGBSE_CLASS_10_GRADE), null);

    submitDivisionAttempt('cgbse-g10-math-c1-ex1', 'cgbse-g10-math-c1-ex1-q1', 'x - 2', '3');
    submitModuleExerciseAttempt(
      LINEAR_EQ_STORAGE_KEY_PREFIX,
      'cgbse-g10-math-c2-ex1',
      VERIFIED_LINEAR_EQ_EX1_QUESTIONS,
      'cgbse-g10-math-c2-ex1-q2-1',
      { questionType: 'dual-input', valueA: '2', valueB: '3' }
    );

    const initial = getRealQuadraticEqEx1Progress('cgbse', CGBSE_CLASS_10_GRADE);
    assert.ok(initial);
    assert.equal(initial.hasStarted, false);
    assert.equal(initial.solvedCount, 0);
    assert.equal(initial.totalQuestions, 10);

    submitModuleExerciseAttempt(
      QUADRATIC_EQ_STORAGE_KEY_PREFIX,
      'cgbse-g10-math-c3-ex1',
      VERIFIED_QUADRATIC_EQ_EX1_QUESTIONS,
      'cgbse-g10-math-c3-ex1-q1-1',
      { questionType: 'mcq', selectedOptionId: 'opt-a' }
    );
    submitModuleExerciseAttempt(
      QUADRATIC_EQ_STORAGE_KEY_PREFIX,
      'cgbse-g10-math-c3-ex1',
      VERIFIED_QUADRATIC_EQ_EX1_QUESTIONS,
      'cgbse-g10-math-c3-ex1-q1-2',
      { questionType: 'mcq', selectedOptionId: 'opt-b' }
    );

    const ch1After = getRealExercise1Progress('cgbse', CGBSE_CLASS_10_GRADE);
    const ch2After = getRealLinearEqEx1Progress('cgbse', CGBSE_CLASS_10_GRADE);
    const ch3After = getRealQuadraticEqEx1Progress('cgbse', CGBSE_CLASS_10_GRADE);
    assert.ok(ch1After && ch2After && ch3After);
    assert.equal(ch1After.solvedCount, 1);
    assert.equal(ch2After.solvedCount, 1);
    assert.equal(ch3After.hasStarted, true);
    assert.equal(ch3After.solvedCount, 2);
    assert.equal(ch3After.totalQuestions, 10);
    assert.equal(ch3After.attemptedCount, 2);
    assert.ok(
      globalThis.localStorage.getItem(
        'nieve_cgbse_g10_math_quadratic_eq_questions_cgbse-g10-math-c3-ex1'
      )
    );
  });

  it('persists Chapter 3 Quadratic Equations Exercise 2 progress under its own key without affecting Ex. 1', () => {
    assert.equal(getRealQuadraticEqEx2Progress('cbse', CGBSE_CLASS_10_GRADE), null);

    submitModuleExerciseAttempt(
      QUADRATIC_EQ_STORAGE_KEY_PREFIX,
      'cgbse-g10-math-c3-ex1',
      VERIFIED_QUADRATIC_EQ_EX1_QUESTIONS,
      'cgbse-g10-math-c3-ex1-q1-1',
      { questionType: 'mcq', selectedOptionId: 'opt-a' }
    );

    const initial = getRealQuadraticEqEx2Progress('cgbse', CGBSE_CLASS_10_GRADE);
    assert.ok(initial);
    assert.equal(initial.hasStarted, false);
    assert.equal(initial.solvedCount, 0);
    assert.equal(initial.totalQuestions, 21);

    // Submit reversed unordered pair for Q2(i): 2, 4
    submitModuleExerciseAttempt(
      QUADRATIC_EQ_STORAGE_KEY_PREFIX,
      'cgbse-g10-math-c3-ex2',
      VERIFIED_QUADRATIC_EQ_EX2_QUESTIONS,
      'cgbse-g10-math-c3-ex2-q2-1',
      { questionType: 'dual-input', valueA: '2', valueB: '4' }
    );
    // Submit reversed fractions for Q4(x): -1/5, 5
    submitModuleExerciseAttempt(
      QUADRATIC_EQ_STORAGE_KEY_PREFIX,
      'cgbse-g10-math-c3-ex2',
      VERIFIED_QUADRATIC_EQ_EX2_QUESTIONS,
      'cgbse-g10-math-c3-ex2-q4-10',
      { questionType: 'dual-input', valueA: '-1/5', valueB: '5' }
    );

    const ex1After = getRealQuadraticEqEx1Progress('cgbse', CGBSE_CLASS_10_GRADE);
    const ex2After = getRealQuadraticEqEx2Progress('cgbse', CGBSE_CLASS_10_GRADE);
    assert.ok(ex1After && ex2After);
    assert.equal(ex1After.solvedCount, 1);
    assert.equal(ex1After.totalQuestions, 10);
    assert.equal(ex2After.hasStarted, true);
    assert.equal(ex2After.solvedCount, 2);
    assert.equal(ex2After.totalQuestions, 21);
    assert.equal(ex2After.attemptedCount, 2);
    assert.ok(
      globalThis.localStorage.getItem(
        'nieve_cgbse_g10_math_quadratic_eq_questions_cgbse-g10-math-c3-ex2'
      )
    );
  });

  it('persists Chapter 3 Quadratic Equations Exercise 3 progress under its own key without affecting Ex. 1-2', () => {
    assert.equal(getRealQuadraticEqEx3Progress('cbse', CGBSE_CLASS_10_GRADE), null);

    submitModuleExerciseAttempt(
      QUADRATIC_EQ_STORAGE_KEY_PREFIX,
      'cgbse-g10-math-c3-ex1',
      VERIFIED_QUADRATIC_EQ_EX1_QUESTIONS,
      'cgbse-g10-math-c3-ex1-q1-1',
      { questionType: 'mcq', selectedOptionId: 'opt-a' }
    );
    submitModuleExerciseAttempt(
      QUADRATIC_EQ_STORAGE_KEY_PREFIX,
      'cgbse-g10-math-c3-ex2',
      VERIFIED_QUADRATIC_EQ_EX2_QUESTIONS,
      'cgbse-g10-math-c3-ex2-q2-1',
      { questionType: 'dual-input', valueA: '2', valueB: '4' }
    );

    const initial = getRealQuadraticEqEx3Progress('cgbse', CGBSE_CLASS_10_GRADE);
    assert.ok(initial);
    assert.equal(initial.hasStarted, false);
    assert.equal(initial.solvedCount, 0);
    assert.equal(initial.totalQuestions, 17);

    // Submit reversed unordered pair for Q1(ii) and expression for Q8
    submitModuleExerciseAttempt(
      QUADRATIC_EQ_STORAGE_KEY_PREFIX,
      'cgbse-g10-math-c3-ex3',
      VERIFIED_QUADRATIC_EQ_EX3_QUESTIONS,
      'cgbse-g10-math-c3-ex3-q1-2',
      { questionType: 'dual-input', valueA: '-2', valueB: '-5/3' }
    );
    submitModuleExerciseAttempt(
      QUADRATIC_EQ_STORAGE_KEY_PREFIX,
      'cgbse-g10-math-c3-ex3',
      VERIFIED_QUADRATIC_EQ_EX3_QUESTIONS,
      'cgbse-g10-math-c3-ex3-q8',
      { questionType: 'expression', answer: '₹250' }
    );

    const ex1After = getRealQuadraticEqEx1Progress('cgbse', CGBSE_CLASS_10_GRADE);
    const ex2After = getRealQuadraticEqEx2Progress('cgbse', CGBSE_CLASS_10_GRADE);
    const ex3After = getRealQuadraticEqEx3Progress('cgbse', CGBSE_CLASS_10_GRADE);
    assert.ok(ex1After && ex2After && ex3After);
    assert.equal(ex1After.solvedCount, 1);
    assert.equal(ex2After.solvedCount, 1);
    assert.equal(ex3After.hasStarted, true);
    assert.equal(ex3After.solvedCount, 2);
    assert.equal(ex3After.totalQuestions, 17);
    assert.equal(ex3After.attemptedCount, 2);
    assert.ok(
      globalThis.localStorage.getItem(
        'nieve_cgbse_g10_math_quadratic_eq_questions_cgbse-g10-math-c3-ex3'
      )
    );
  });

  it('persists Chapter 3 Quadratic Equations Exercise 4 progress under its own key without affecting Ex. 1-3', () => {
    assert.equal(getRealQuadraticEqEx4Progress('cbse', CGBSE_CLASS_10_GRADE), null);

    submitModuleExerciseAttempt(
      QUADRATIC_EQ_STORAGE_KEY_PREFIX,
      'cgbse-g10-math-c3-ex1',
      VERIFIED_QUADRATIC_EQ_EX1_QUESTIONS,
      'cgbse-g10-math-c3-ex1-q1-1',
      { questionType: 'mcq', selectedOptionId: 'opt-a' }
    );
    submitModuleExerciseAttempt(
      QUADRATIC_EQ_STORAGE_KEY_PREFIX,
      'cgbse-g10-math-c3-ex2',
      VERIFIED_QUADRATIC_EQ_EX2_QUESTIONS,
      'cgbse-g10-math-c3-ex2-q2-1',
      { questionType: 'dual-input', valueA: '2', valueB: '4' }
    );
    submitModuleExerciseAttempt(
      QUADRATIC_EQ_STORAGE_KEY_PREFIX,
      'cgbse-g10-math-c3-ex3',
      VERIFIED_QUADRATIC_EQ_EX3_QUESTIONS,
      'cgbse-g10-math-c3-ex3-q8',
      { questionType: 'expression', answer: '250' }
    );

    const initial = getRealQuadraticEqEx4Progress('cgbse', CGBSE_CLASS_10_GRADE);
    assert.ok(initial);
    assert.equal(initial.hasStarted, false);
    assert.equal(initial.solvedCount, 0);
    assert.equal(initial.totalQuestions, 25);

    // Submit Q1(iii) exact discriminant 32 and Q4(i) reversed unordered pair (-1, 2/9)
    submitModuleExerciseAttempt(
      QUADRATIC_EQ_STORAGE_KEY_PREFIX,
      'cgbse-g10-math-c3-ex4',
      VERIFIED_QUADRATIC_EQ_EX4_QUESTIONS,
      'cgbse-g10-math-c3-ex4-q1-3',
      { questionType: 'expression', answer: '32' }
    );
    submitModuleExerciseAttempt(
      QUADRATIC_EQ_STORAGE_KEY_PREFIX,
      'cgbse-g10-math-c3-ex4',
      VERIFIED_QUADRATIC_EQ_EX4_QUESTIONS,
      'cgbse-g10-math-c3-ex4-q4-1',
      { questionType: 'dual-input', valueA: '-1', valueB: '2/9' }
    );

    const ex1After = getRealQuadraticEqEx1Progress('cgbse', CGBSE_CLASS_10_GRADE);
    const ex2After = getRealQuadraticEqEx2Progress('cgbse', CGBSE_CLASS_10_GRADE);
    const ex3After = getRealQuadraticEqEx3Progress('cgbse', CGBSE_CLASS_10_GRADE);
    const ex4After = getRealQuadraticEqEx4Progress('cgbse', CGBSE_CLASS_10_GRADE);
    assert.ok(ex1After && ex2After && ex3After && ex4After);
    assert.equal(ex1After.solvedCount, 1);
    assert.equal(ex2After.solvedCount, 1);
    assert.equal(ex3After.solvedCount, 1);
    assert.equal(ex4After.hasStarted, true);
    assert.equal(ex4After.solvedCount, 2);
    assert.equal(ex4After.totalQuestions, 25);
    assert.equal(ex4After.attemptedCount, 2);
    assert.ok(
      globalThis.localStorage.getItem(
        'nieve_cgbse_g10_math_quadratic_eq_questions_cgbse-g10-math-c3-ex4'
      )
    );
  });

  it('persists Chapter 3 Quadratic Equations Exercise 5 progress under its own key without affecting Ex. 1-4', () => {
    assert.equal(getRealQuadraticEqEx5Progress('cbse', CGBSE_CLASS_10_GRADE), null);

    submitModuleExerciseAttempt(
      QUADRATIC_EQ_STORAGE_KEY_PREFIX,
      'cgbse-g10-math-c3-ex1',
      VERIFIED_QUADRATIC_EQ_EX1_QUESTIONS,
      'cgbse-g10-math-c3-ex1-q1-1',
      { questionType: 'mcq', selectedOptionId: 'opt-a' }
    );
    submitModuleExerciseAttempt(
      QUADRATIC_EQ_STORAGE_KEY_PREFIX,
      'cgbse-g10-math-c3-ex2',
      VERIFIED_QUADRATIC_EQ_EX2_QUESTIONS,
      'cgbse-g10-math-c3-ex2-q2-1',
      { questionType: 'dual-input', valueA: '2', valueB: '4' }
    );
    submitModuleExerciseAttempt(
      QUADRATIC_EQ_STORAGE_KEY_PREFIX,
      'cgbse-g10-math-c3-ex3',
      VERIFIED_QUADRATIC_EQ_EX3_QUESTIONS,
      'cgbse-g10-math-c3-ex3-q8',
      { questionType: 'expression', answer: '250' }
    );
    submitModuleExerciseAttempt(
      QUADRATIC_EQ_STORAGE_KEY_PREFIX,
      'cgbse-g10-math-c3-ex4',
      VERIFIED_QUADRATIC_EQ_EX4_QUESTIONS,
      'cgbse-g10-math-c3-ex4-q1-3',
      { questionType: 'expression', answer: '32' }
    );

    const initial = getRealQuadraticEqEx5Progress('cgbse', CGBSE_CLASS_10_GRADE);
    assert.ok(initial);
    assert.equal(initial.hasStarted, false);
    assert.equal(initial.solvedCount, 0);
    assert.equal(initial.totalQuestions, 19);

    // Submit Q2(ii) exact equation and Q3(i) sum & product
    submitModuleExerciseAttempt(
      QUADRATIC_EQ_STORAGE_KEY_PREFIX,
      'cgbse-g10-math-c3-ex5',
      VERIFIED_QUADRATIC_EQ_EX5_QUESTIONS,
      'cgbse-g10-math-c3-ex5-q2-2',
      { questionType: 'expression', answer: 'x² + 16x + 55 = 0' }
    );
    submitModuleExerciseAttempt(
      QUADRATIC_EQ_STORAGE_KEY_PREFIX,
      'cgbse-g10-math-c3-ex5',
      VERIFIED_QUADRATIC_EQ_EX5_QUESTIONS,
      'cgbse-g10-math-c3-ex5-q3-1',
      { questionType: 'dual-input', valueA: '-7/3', valueB: '1/3' }
    );

    const ex1After = getRealQuadraticEqEx1Progress('cgbse', CGBSE_CLASS_10_GRADE);
    const ex2After = getRealQuadraticEqEx2Progress('cgbse', CGBSE_CLASS_10_GRADE);
    const ex3After = getRealQuadraticEqEx3Progress('cgbse', CGBSE_CLASS_10_GRADE);
    const ex4After = getRealQuadraticEqEx4Progress('cgbse', CGBSE_CLASS_10_GRADE);
    const ex5After = getRealQuadraticEqEx5Progress('cgbse', CGBSE_CLASS_10_GRADE);
    assert.ok(ex1After && ex2After && ex3After && ex4After && ex5After);
    assert.equal(ex1After.solvedCount, 1);
    assert.equal(ex2After.solvedCount, 1);
    assert.equal(ex3After.solvedCount, 1);
    assert.equal(ex4After.solvedCount, 1);
    assert.equal(ex5After.hasStarted, true);
    assert.equal(ex5After.solvedCount, 2);
    assert.equal(ex5After.totalQuestions, 19);
    assert.equal(ex5After.attemptedCount, 2);
    assert.ok(
      globalThis.localStorage.getItem(
        'nieve_cgbse_g10_math_quadratic_eq_questions_cgbse-g10-math-c3-ex5'
      )
    );
  });

  it('persists Chapter 4 Arithmetic Progression Exercise 1 progress under its own key without affecting Ch. 1-3', () => {
    assert.equal(getRealArithmeticProgEx1Progress('cbse', CGBSE_CLASS_10_GRADE), null);

    submitDivisionAttempt('cgbse-g10-math-c1-ex1', 'cgbse-g10-math-c1-ex1-q1', 'x - 2', '3');
    submitModuleExerciseAttempt(
      QUADRATIC_EQ_STORAGE_KEY_PREFIX,
      'cgbse-g10-math-c3-ex5',
      VERIFIED_QUADRATIC_EQ_EX5_QUESTIONS,
      'cgbse-g10-math-c3-ex5-q2-2',
      { questionType: 'expression', answer: 'x^2 + 16x + 55 = 0' }
    );

    const initial = getRealArithmeticProgEx1Progress('cgbse', CGBSE_CLASS_10_GRADE);
    assert.ok(initial);
    assert.equal(initial.hasStarted, false);
    assert.equal(initial.solvedCount, 0);
    assert.equal(initial.totalQuestions, 26);

    submitModuleExerciseAttempt(
      ARITHMETIC_PROG_STORAGE_KEY_PREFIX,
      'cgbse-g10-math-c4-ex1',
      VERIFIED_ARITHMETIC_PROG_EX1_QUESTIONS,
      'cgbse-g10-math-c4-ex1-q2',
      { questionType: 'mcq', selectedOptionId: 'opt-a' }
    );
    submitModuleExerciseAttempt(
      ARITHMETIC_PROG_STORAGE_KEY_PREFIX,
      'cgbse-g10-math-c4-ex1',
      VERIFIED_ARITHMETIC_PROG_EX1_QUESTIONS,
      'cgbse-g10-math-c4-ex1-q7',
      { questionType: 'expression', answer: '31' }
    );

    const ch1After = getRealExercise1Progress('cgbse', CGBSE_CLASS_10_GRADE);
    const ch3Ex5After = getRealQuadraticEqEx5Progress('cgbse', CGBSE_CLASS_10_GRADE);
    const ch4Ex1After = getRealArithmeticProgEx1Progress('cgbse', CGBSE_CLASS_10_GRADE);
    assert.ok(ch1After && ch3Ex5After && ch4Ex1After);
    assert.equal(ch1After.solvedCount, 1);
    assert.equal(ch3Ex5After.solvedCount, 1);
    assert.equal(ch4Ex1After.hasStarted, true);
    assert.equal(ch4Ex1After.solvedCount, 2);
    assert.equal(ch4Ex1After.totalQuestions, 26);
    assert.equal(ch4Ex1After.attemptedCount, 2);
    assert.ok(
      globalThis.localStorage.getItem(
        'nieve_cgbse_g10_math_arithmetic_prog_questions_cgbse-g10-math-c4-ex1'
      )
    );
  });

  it('persists Chapter 4 Arithmetic Progression Exercise 2 (Q1-Q8) progress separately from Ex. 1', () => {
    assert.equal(getRealArithmeticProgEx2Progress('cbse', CGBSE_CLASS_10_GRADE), null);

    // Submit Q7 and Q9 (corrected constant difference 99) under Ex. 1
    submitModuleExerciseAttempt(
      ARITHMETIC_PROG_STORAGE_KEY_PREFIX,
      'cgbse-g10-math-c4-ex1',
      VERIFIED_ARITHMETIC_PROG_EX1_QUESTIONS,
      'cgbse-g10-math-c4-ex1-q7',
      { questionType: 'expression', answer: '31' }
    );
    submitModuleExerciseAttempt(
      ARITHMETIC_PROG_STORAGE_KEY_PREFIX,
      'cgbse-g10-math-c4-ex1',
      VERIFIED_ARITHMETIC_PROG_EX1_QUESTIONS,
      'cgbse-g10-math-c4-ex1-q9',
      { questionType: 'expression', answer: '99' }
    );

    const initial = getRealArithmeticProgEx2Progress('cgbse', CGBSE_CLASS_10_GRADE);
    assert.ok(initial);
    assert.equal(initial.hasStarted, false);
    assert.equal(initial.solvedCount, 0);
    assert.equal(initial.totalQuestions, 8);

    // Submit Q3 reversed unordered pair (5, 9) and Q8 fraction (149/31) under Ex. 2
    submitModuleExerciseAttempt(
      ARITHMETIC_PROG_STORAGE_KEY_PREFIX,
      'cgbse-g10-math-c4-ex2',
      VERIFIED_ARITHMETIC_PROG_EX2_QUESTIONS,
      'cgbse-g10-math-c4-ex2-am-3',
      { questionType: 'dual-input', valueA: '5', valueB: '9' }
    );
    submitModuleExerciseAttempt(
      ARITHMETIC_PROG_STORAGE_KEY_PREFIX,
      'cgbse-g10-math-c4-ex2',
      VERIFIED_ARITHMETIC_PROG_EX2_QUESTIONS,
      'cgbse-g10-math-c4-ex2-am-8',
      { questionType: 'expression', answer: '149/31' }
    );

    const ex1After = getRealArithmeticProgEx1Progress('cgbse', CGBSE_CLASS_10_GRADE);
    const ex2After = getRealArithmeticProgEx2Progress('cgbse', CGBSE_CLASS_10_GRADE);
    assert.ok(ex1After && ex2After);
    assert.equal(ex1After.solvedCount, 2);
    assert.equal(ex1After.totalQuestions, 26);
    assert.equal(ex2After.hasStarted, true);
    assert.equal(ex2After.solvedCount, 2);
    assert.equal(ex2After.totalQuestions, 8);
    assert.equal(ex2After.attemptedCount, 2);
    assert.ok(
      globalThis.localStorage.getItem(
        'nieve_cgbse_g10_math_arithmetic_prog_questions_cgbse-g10-math-c4-ex2'
      )
    );
  });

  it('safely migrates legacy Q8-Q22 entries from Ex. 2 into Ex. 1 without overwriting newer progress or throwing', () => {
    // Missing keys and malformed JSON must never throw
    assert.doesNotThrow(() => migrateLegacyArithmeticProgEx2Storage());
    globalThis.localStorage.setItem(
      'nieve_cgbse_g10_math_arithmetic_prog_questions_cgbse-g10-math-c4-ex2',
      '{not-valid-json'
    );
    assert.doesNotThrow(() => migrateLegacyArithmeticProgEx2Storage());

    // Seed newer Ex 1 record for Q8 (unsolved wrong attempt) plus Q7 solved
    globalThis.localStorage.setItem(
      'nieve_cgbse_g10_math_arithmetic_prog_questions_cgbse-g10-math-c4-ex1',
      JSON.stringify([
        { id: 'cgbse-g10-math-c4-ex1-q7', exerciseId: 'cgbse-g10-math-c4-ex1', questionNumber: 11, isSubmitted: true, isCorrect: true },
        { id: 'cgbse-g10-math-c4-ex1-q8', exerciseId: 'cgbse-g10-math-c4-ex1', questionNumber: 12, isSubmitted: true, isCorrect: false },
      ])
    );

    // Seed legacy Ex 2 containing Q8 (should NOT overwrite newer Ex 1), Q9 (should migrate), and AM-1 (should remain)
    globalThis.localStorage.setItem(
      'nieve_cgbse_g10_math_arithmetic_prog_questions_cgbse-g10-math-c4-ex2',
      JSON.stringify([
        { id: 'cgbse-g10-math-c4-ex2-q8', exerciseId: 'cgbse-g10-math-c4-ex2', questionNumber: 1, isSubmitted: true, isCorrect: true },
        { id: 'cgbse-g10-math-c4-ex2-q9', exerciseId: 'cgbse-g10-math-c4-ex2', questionNumber: 2, isSubmitted: true, isCorrect: true },
        { id: 'cgbse-g10-math-c4-ex2-am-1', exerciseId: 'cgbse-g10-math-c4-ex2', questionNumber: 16, isSubmitted: true, isCorrect: true },
      ])
    );

    const ex1 = getRealArithmeticProgEx1Progress('cgbse', CGBSE_CLASS_10_GRADE);
    const ex2 = getRealArithmeticProgEx2Progress('cgbse', CGBSE_CLASS_10_GRADE);
    assert.ok(ex1 && ex2);
    assert.equal(ex1.solvedCount, 2); // q7 + migrated q9; newer unsolved q8 preserved
    assert.equal(ex1.attemptedCount, 3);
    assert.equal(ex1.totalQuestions, 26);
    assert.equal(ex2.solvedCount, 1); // only am-1 remains
    assert.equal(ex2.totalQuestions, 8);

    const migratedEx1 = JSON.parse(
      globalThis.localStorage.getItem(
        'nieve_cgbse_g10_math_arithmetic_prog_questions_cgbse-g10-math-c4-ex1'
      ) || '[]'
    );
    assert.equal(
      migratedEx1.find((q: { id: string }) => q.id === 'cgbse-g10-math-c4-ex1-q9')?.questionNumber,
      13
    );
    assert.equal(
      migratedEx1.find((q: { id: string }) => q.id === 'cgbse-g10-math-c4-ex1-q8')?.isCorrect,
      false
    );
  });

  it('persists Chapter 4 Arithmetic Progression Exercise 3 progress separately from Ex. 1-2', () => {
    assert.equal(getRealArithmeticProgEx3Progress('cbse', CGBSE_CLASS_10_GRADE), null);

    // Seed Ex. 1 and Ex. 2 with solved items
    submitModuleExerciseAttempt(
      ARITHMETIC_PROG_STORAGE_KEY_PREFIX,
      'cgbse-g10-math-c4-ex1',
      VERIFIED_ARITHMETIC_PROG_EX1_QUESTIONS,
      'cgbse-g10-math-c4-ex1-q7',
      { questionType: 'expression', answer: '31' }
    );
    submitModuleExerciseAttempt(
      ARITHMETIC_PROG_STORAGE_KEY_PREFIX,
      'cgbse-g10-math-c4-ex2',
      VERIFIED_ARITHMETIC_PROG_EX2_QUESTIONS,
      'cgbse-g10-math-c4-ex2-am-8',
      { questionType: 'expression', answer: '149/31' }
    );

    const initial = getRealArithmeticProgEx3Progress('cgbse', CGBSE_CLASS_10_GRADE);
    assert.ok(initial);
    assert.equal(initial.hasStarted, false);
    assert.equal(initial.solvedCount, 0);
    assert.equal(initial.totalQuestions, 25);

    // Submit 1(iv) fraction (33/20) and Q17 ordered dual-input (27750, 1650) under Ex. 3
    submitModuleExerciseAttempt(
      ARITHMETIC_PROG_STORAGE_KEY_PREFIX,
      'cgbse-g10-math-c4-ex3',
      VERIFIED_ARITHMETIC_PROG_EX3_QUESTIONS,
      'cgbse-g10-math-c4-ex3-q1-4',
      { questionType: 'expression', answer: '33/20' }
    );
    submitModuleExerciseAttempt(
      ARITHMETIC_PROG_STORAGE_KEY_PREFIX,
      'cgbse-g10-math-c4-ex3',
      VERIFIED_ARITHMETIC_PROG_EX3_QUESTIONS,
      'cgbse-g10-math-c4-ex3-q17',
      { questionType: 'dual-input', valueA: '27750', valueB: '1650' }
    );

    const ex1After = getRealArithmeticProgEx1Progress('cgbse', CGBSE_CLASS_10_GRADE);
    const ex2After = getRealArithmeticProgEx2Progress('cgbse', CGBSE_CLASS_10_GRADE);
    const ex3After = getRealArithmeticProgEx3Progress('cgbse', CGBSE_CLASS_10_GRADE);
    assert.ok(ex1After && ex2After && ex3After);
    assert.equal(ex1After.solvedCount, 1);
    assert.equal(ex1After.totalQuestions, 26);
    assert.equal(ex2After.solvedCount, 1);
    assert.equal(ex2After.totalQuestions, 8);
    assert.equal(ex3After.hasStarted, true);
    assert.equal(ex3After.solvedCount, 2);
    assert.equal(ex3After.totalQuestions, 25);
    assert.equal(ex3After.attemptedCount, 2);
    assert.ok(
      globalThis.localStorage.getItem(
        'nieve_cgbse_g10_math_arithmetic_prog_questions_cgbse-g10-math-c4-ex3'
      )
    );
  });

  it('persists Chapter 5 Ratio and Proportion Exercises 1-3 under isolated keys without affecting Ch. 4', () => {
    assert.equal(getRealRatioPropEx1Progress('cbse', CGBSE_CLASS_10_GRADE), null);
    assert.equal(getRealRatioPropEx2Progress('cbse', CGBSE_CLASS_10_GRADE), null);
    assert.equal(getRealRatioPropEx3Progress('cbse', CGBSE_CLASS_10_GRADE), null);

    // Seed Ch. 4 Ex. 3 to ensure isolation
    submitModuleExerciseAttempt(
      ARITHMETIC_PROG_STORAGE_KEY_PREFIX,
      'cgbse-g10-math-c4-ex3',
      VERIFIED_ARITHMETIC_PROG_EX3_QUESTIONS,
      'cgbse-g10-math-c4-ex3-q1-4',
      { questionType: 'expression', answer: '33/20' }
    );

    submitModuleExerciseAttempt(
      RATIO_PROP_STORAGE_KEY_PREFIX,
      'cgbse-g10-math-c5-ex1',
      VERIFIED_RATIO_PROP_EX1_QUESTIONS,
      'cgbse-g10-math-c5-ex1-q5',
      { questionType: 'expression', answer: '25%' }
    );
    submitModuleExerciseAttempt(
      RATIO_PROP_STORAGE_KEY_PREFIX,
      'cgbse-g10-math-c5-ex2',
      VERIFIED_RATIO_PROP_EX2_QUESTIONS,
      'cgbse-g10-math-c5-ex2-q5',
      { questionType: 'expression', answer: '100 litres' }
    );
    submitModuleExerciseAttempt(
      RATIO_PROP_STORAGE_KEY_PREFIX,
      'cgbse-g10-math-c5-ex3',
      VERIFIED_RATIO_PROP_EX3_QUESTIONS,
      'cgbse-g10-math-c5-ex3-q6',
      { questionType: 'dual-input', valueA: '48', valueB: '12' }
    );

    const ch4Ex3 = getRealArithmeticProgEx3Progress('cgbse', CGBSE_CLASS_10_GRADE);
    const ch5Ex1 = getRealRatioPropEx1Progress('cgbse', CGBSE_CLASS_10_GRADE);
    const ch5Ex2 = getRealRatioPropEx2Progress('cgbse', CGBSE_CLASS_10_GRADE);
    const ch5Ex3 = getRealRatioPropEx3Progress('cgbse', CGBSE_CLASS_10_GRADE);
    assert.ok(ch4Ex3 && ch5Ex1 && ch5Ex2 && ch5Ex3);
    assert.equal(ch4Ex3.solvedCount, 1);
    assert.equal(ch5Ex1.solvedCount, 1);
    assert.equal(ch5Ex1.totalQuestions, 6);
    assert.equal(ch5Ex2.solvedCount, 1);
    assert.equal(ch5Ex2.totalQuestions, 5);
    assert.equal(ch5Ex3.solvedCount, 1);
    assert.equal(ch5Ex3.totalQuestions, 19);
    assert.ok(
      globalThis.localStorage.getItem(
        'nieve_cgbse_g10_math_ratio_prop_questions_cgbse-g10-math-c5-ex1'
      )
    );
    assert.ok(
      globalThis.localStorage.getItem(
        'nieve_cgbse_g10_math_ratio_prop_questions_cgbse-g10-math-c5-ex2'
      )
    );
    assert.ok(
      globalThis.localStorage.getItem(
        'nieve_cgbse_g10_math_ratio_prop_questions_cgbse-g10-math-c5-ex3'
      )
    );
  });

  it('persists Chapter 6 Coordinate Geometry Exercises 1-3 under isolated keys without affecting Ch. 5', () => {
    assert.equal(getRealCoordGeomEx1Progress('cbse', CGBSE_CLASS_10_GRADE), null);
    assert.equal(getRealCoordGeomEx2Progress('cbse', CGBSE_CLASS_10_GRADE), null);
    assert.equal(getRealCoordGeomEx3Progress('cbse', CGBSE_CLASS_10_GRADE), null);

    // Seed Ch. 5 Ex. 3 to ensure isolation
    submitModuleExerciseAttempt(
      RATIO_PROP_STORAGE_KEY_PREFIX,
      'cgbse-g10-math-c5-ex3',
      VERIFIED_RATIO_PROP_EX3_QUESTIONS,
      'cgbse-g10-math-c5-ex3-q15',
      { questionType: 'expression', answer: '144/5' }
    );

    submitModuleExerciseAttempt(
      COORD_GEOM_STORAGE_KEY_PREFIX,
      'cgbse-g10-math-c6-ex1',
      VERIFIED_COORD_GEOM_EX1_QUESTIONS,
      'cgbse-g10-math-c6-ex1-q4-3',
      { questionType: 'mcq', selectedOptionId: 'opt-a' }
    );
    submitModuleExerciseAttempt(
      COORD_GEOM_STORAGE_KEY_PREFIX,
      'cgbse-g10-math-c6-ex2',
      VERIFIED_COORD_GEOM_EX2_QUESTIONS,
      'cgbse-g10-math-c6-ex2-q5',
      { questionType: 'expression', answer: '-1/3' }
    );
    submitModuleExerciseAttempt(
      COORD_GEOM_STORAGE_KEY_PREFIX,
      'cgbse-g10-math-c6-ex3',
      VERIFIED_COORD_GEOM_EX3_QUESTIONS,
      'cgbse-g10-math-c6-ex3-q3',
      { questionType: 'dual-input', valueA: '13', valueB: '-8.6' }
    );

    const ch5Ex3 = getRealRatioPropEx3Progress('cgbse', CGBSE_CLASS_10_GRADE);
    const ch6Ex1 = getRealCoordGeomEx1Progress('cgbse', CGBSE_CLASS_10_GRADE);
    const ch6Ex2 = getRealCoordGeomEx2Progress('cgbse', CGBSE_CLASS_10_GRADE);
    const ch6Ex3 = getRealCoordGeomEx3Progress('cgbse', CGBSE_CLASS_10_GRADE);
    assert.ok(ch5Ex3 && ch6Ex1 && ch6Ex2 && ch6Ex3);
    assert.equal(ch5Ex3.solvedCount, 1);
    assert.equal(ch6Ex1.solvedCount, 1);
    assert.equal(ch6Ex1.totalQuestions, 16);
    assert.equal(ch6Ex2.solvedCount, 1);
    assert.equal(ch6Ex2.totalQuestions, 6);
    assert.equal(ch6Ex3.solvedCount, 1);
    assert.equal(ch6Ex3.totalQuestions, 14);
    assert.ok(
      globalThis.localStorage.getItem(
        'nieve_cgbse_g10_math_coord_geom_questions_cgbse-g10-math-c6-ex1'
      )
    );
    assert.ok(
      globalThis.localStorage.getItem(
        'nieve_cgbse_g10_math_coord_geom_questions_cgbse-g10-math-c6-ex2'
      )
    );
    assert.ok(
      globalThis.localStorage.getItem(
        'nieve_cgbse_g10_math_coord_geom_questions_cgbse-g10-math-c6-ex3'
      )
    );
  });

  it('persists Chapter 7 Graphs Exercise 1 under its own key without affecting Ch. 6', () => {
    assert.equal(getRealGraphsEx1Progress('cbse', CGBSE_CLASS_10_GRADE), null);

    // Seed Ch. 6 Ex. 3 to ensure isolation
    submitModuleExerciseAttempt(
      COORD_GEOM_STORAGE_KEY_PREFIX,
      'cgbse-g10-math-c6-ex3',
      VERIFIED_COORD_GEOM_EX3_QUESTIONS,
      'cgbse-g10-math-c6-ex3-q3',
      { questionType: 'dual-input', valueA: '13', valueB: '-8.6' }
    );

    const initial = getRealGraphsEx1Progress('cgbse', CGBSE_CLASS_10_GRADE);
    assert.ok(initial);
    assert.equal(initial.hasStarted, false);
    assert.equal(initial.solvedCount, 0);
    assert.equal(initial.totalQuestions, 12);

    submitModuleExerciseAttempt(
      GRAPHS_STORAGE_KEY_PREFIX,
      'cgbse-g10-math-c7-ex1',
      VERIFIED_GRAPHS_EX1_QUESTIONS,
      'cgbse-g10-math-c7-ex1-q3',
      { questionType: 'expression', answer: '15' }
    );
    submitModuleExerciseAttempt(
      GRAPHS_STORAGE_KEY_PREFIX,
      'cgbse-g10-math-c7-ex1',
      VERIFIED_GRAPHS_EX1_QUESTIONS,
      'cgbse-g10-math-c7-ex1-q6-2',
      { questionType: 'dual-input', valueA: '32.5', valueB: '2' }
    );
    submitModuleExerciseAttempt(
      GRAPHS_STORAGE_KEY_PREFIX,
      'cgbse-g10-math-c7-ex1',
      VERIFIED_GRAPHS_EX1_QUESTIONS,
      'cgbse-g10-math-c7-ex1-q10-2',
      { questionType: 'dual-input', valueA: '90', valueB: '60' }
    );

    const ch6Ex3 = getRealCoordGeomEx3Progress('cgbse', CGBSE_CLASS_10_GRADE);
    const ch7Ex1 = getRealGraphsEx1Progress('cgbse', CGBSE_CLASS_10_GRADE);
    assert.ok(ch6Ex3 && ch7Ex1);
    assert.equal(ch6Ex3.solvedCount, 1);
    assert.equal(ch7Ex1.hasStarted, true);
    assert.equal(ch7Ex1.solvedCount, 3);
    assert.equal(ch7Ex1.attemptedCount, 3);
    assert.equal(ch7Ex1.totalQuestions, 12);
    assert.equal(ch7Ex1.isComplete, false);
    assert.ok(
      globalThis.localStorage.getItem(
        'nieve_cgbse_g10_math_graphs_questions_cgbse-g10-math-c7-ex1'
      )
    );
  });

  it('persists Chapter 8 Banking and Taxation Exercises 1-2 under isolated keys without affecting Ch. 7', () => {
    assert.equal(getRealBankingTaxEx1Progress('cbse', CGBSE_CLASS_10_GRADE), null);
    assert.equal(getRealBankingTaxEx2Progress('cbse', CGBSE_CLASS_10_GRADE), null);

    // Seed Ch. 7 Ex. 1 to ensure isolation
    submitModuleExerciseAttempt(
      GRAPHS_STORAGE_KEY_PREFIX,
      'cgbse-g10-math-c7-ex1',
      VERIFIED_GRAPHS_EX1_QUESTIONS,
      'cgbse-g10-math-c7-ex1-q3',
      { questionType: 'expression', answer: '15' }
    );

    submitModuleExerciseAttempt(
      BANKING_TAX_STORAGE_KEY_PREFIX,
      'cgbse-g10-math-c8-ex1',
      VERIFIED_BANKING_TAX_EX1_QUESTIONS,
      'cgbse-g10-math-c8-ex1-q1',
      { questionType: 'expression', answer: '3787.50' }
    );
    submitModuleExerciseAttempt(
      BANKING_TAX_STORAGE_KEY_PREFIX,
      'cgbse-g10-math-c8-ex1',
      VERIFIED_BANKING_TAX_EX1_QUESTIONS,
      'cgbse-g10-math-c8-ex1-q10',
      { questionType: 'expression', answer: '54121.6' }
    );
    submitModuleExerciseAttempt(
      BANKING_TAX_STORAGE_KEY_PREFIX,
      'cgbse-g10-math-c8-ex2',
      VERIFIED_BANKING_TAX_EX2_QUESTIONS,
      'cgbse-g10-math-c8-ex2-q6',
      { questionType: 'dual-input', valueA: '31312', valueB: '14812' }
    );

    const ch7Ex1 = getRealGraphsEx1Progress('cgbse', CGBSE_CLASS_10_GRADE);
    const ch8Ex1 = getRealBankingTaxEx1Progress('cgbse', CGBSE_CLASS_10_GRADE);
    const ch8Ex2 = getRealBankingTaxEx2Progress('cgbse', CGBSE_CLASS_10_GRADE);
    assert.ok(ch7Ex1 && ch8Ex1 && ch8Ex2);
    assert.equal(ch7Ex1.solvedCount, 1);
    assert.equal(ch8Ex1.solvedCount, 2);
    assert.equal(ch8Ex1.totalQuestions, 12);
    assert.equal(ch8Ex2.solvedCount, 1);
    assert.equal(ch8Ex2.totalQuestions, 7);
    assert.ok(
      globalThis.localStorage.getItem(
        'nieve_cgbse_g10_math_banking_tax_questions_cgbse-g10-math-c8-ex1'
      )
    );
    assert.ok(
      globalThis.localStorage.getItem(
        'nieve_cgbse_g10_math_banking_tax_questions_cgbse-g10-math-c8-ex2'
      )
    );
  });

  it('persists Chapter 9 Trigonometric Equations and Identities Exercises 1-3 under isolated keys without affecting Ch. 8', () => {
    assert.equal(getRealTrigoEx1Progress('cbse', CGBSE_CLASS_10_GRADE), null);
    assert.equal(getRealTrigoEx2Progress('cbse', CGBSE_CLASS_10_GRADE), null);
    assert.equal(getRealTrigoEx3Progress('cbse', CGBSE_CLASS_10_GRADE), null);

    // Seed Ch. 8 Ex. 2 to ensure isolation
    submitModuleExerciseAttempt(
      BANKING_TAX_STORAGE_KEY_PREFIX,
      'cgbse-g10-math-c8-ex2',
      VERIFIED_BANKING_TAX_EX2_QUESTIONS,
      'cgbse-g10-math-c8-ex2-q6',
      { questionType: 'dual-input', valueA: '31312', valueB: '14812' }
    );

    submitModuleExerciseAttempt(
      TRIGO_STORAGE_KEY_PREFIX,
      'cgbse-g10-math-c9-ex1',
      VERIFIED_TRIGO_EX1_QUESTIONS,
      'cgbse-g10-math-c9-ex1-q1',
      { questionType: 'mcq', selectedOptionId: 'opt-b' }
    );
    submitModuleExerciseAttempt(
      TRIGO_STORAGE_KEY_PREFIX,
      'cgbse-g10-math-c9-ex2',
      VERIFIED_TRIGO_EX2_QUESTIONS,
      'cgbse-g10-math-c9-ex2-q1',
      { questionType: 'dual-input', valueA: '90°', valueB: '30°' }
    );
    submitModuleExerciseAttempt(
      TRIGO_STORAGE_KEY_PREFIX,
      'cgbse-g10-math-c9-ex3',
      VERIFIED_TRIGO_EX3_QUESTIONS,
      'cgbse-g10-math-c9-ex3-q9',
      { questionType: 'expression', answer: '42°' }
    );

    const ch8Ex2 = getRealBankingTaxEx2Progress('cgbse', CGBSE_CLASS_10_GRADE);
    const ch9Ex1 = getRealTrigoEx1Progress('cgbse', CGBSE_CLASS_10_GRADE);
    const ch9Ex2 = getRealTrigoEx2Progress('cgbse', CGBSE_CLASS_10_GRADE);
    const ch9Ex3 = getRealTrigoEx3Progress('cgbse', CGBSE_CLASS_10_GRADE);
    assert.ok(ch8Ex2 && ch9Ex1 && ch9Ex2 && ch9Ex3);
    assert.equal(ch8Ex2.solvedCount, 1);
    assert.equal(ch9Ex1.solvedCount, 1);
    assert.equal(ch9Ex1.totalQuestions, 11);
    assert.equal(ch9Ex2.solvedCount, 1);
    assert.equal(ch9Ex2.totalQuestions, 5);
    assert.equal(ch9Ex3.solvedCount, 1);
    assert.equal(ch9Ex3.totalQuestions, 22);
    assert.ok(
      globalThis.localStorage.getItem(
        'nieve_cgbse_g10_math_trigo_questions_cgbse-g10-math-c9-ex1'
      )
    );
    assert.ok(
      globalThis.localStorage.getItem(
        'nieve_cgbse_g10_math_trigo_questions_cgbse-g10-math-c9-ex2'
      )
    );
    assert.ok(
      globalThis.localStorage.getItem(
        'nieve_cgbse_g10_math_trigo_questions_cgbse-g10-math-c9-ex3'
      )
    );
  });

  it('persists Chapter 10 Height and Distance Exercise 1 under its own key without affecting Ch. 9', () => {
    assert.equal(getRealHeightDistEx1Progress('cbse', CGBSE_CLASS_10_GRADE), null);

    // Seed Ch. 9 Ex. 3 to ensure isolation
    submitModuleExerciseAttempt(
      TRIGO_STORAGE_KEY_PREFIX,
      'cgbse-g10-math-c9-ex3',
      VERIFIED_TRIGO_EX3_QUESTIONS,
      'cgbse-g10-math-c9-ex3-q9',
      { questionType: 'expression', answer: '42°' }
    );

    const initial = getRealHeightDistEx1Progress('cgbse', CGBSE_CLASS_10_GRADE);
    assert.ok(initial);
    assert.equal(initial.hasStarted, false);
    assert.equal(initial.solvedCount, 0);
    assert.equal(initial.totalQuestions, 11);

    submitModuleExerciseAttempt(
      HEIGHT_DIST_STORAGE_KEY_PREFIX,
      'cgbse-g10-math-c10-ex1',
      VERIFIED_HEIGHT_DIST_EX1_QUESTIONS,
      'cgbse-g10-math-c10-ex1-q3',
      { questionType: 'expression', answer: '120 m' }
    );
    submitModuleExerciseAttempt(
      HEIGHT_DIST_STORAGE_KEY_PREFIX,
      'cgbse-g10-math-c10-ex1',
      VERIFIED_HEIGHT_DIST_EX1_QUESTIONS,
      'cgbse-g10-math-c10-ex1-q7',
      { questionType: 'dual-input', valueA: '60', valueB: '25.98' }
    );

    const ch9Ex3 = getRealTrigoEx3Progress('cgbse', CGBSE_CLASS_10_GRADE);
    const ch10Ex1 = getRealHeightDistEx1Progress('cgbse', CGBSE_CLASS_10_GRADE);
    assert.ok(ch9Ex3 && ch10Ex1);
    assert.equal(ch9Ex3.solvedCount, 1);
    assert.equal(ch10Ex1.hasStarted, true);
    assert.equal(ch10Ex1.solvedCount, 2);
    assert.equal(ch10Ex1.attemptedCount, 2);
    assert.equal(ch10Ex1.totalQuestions, 11);
    assert.equal(ch10Ex1.isComplete, false);
    assert.ok(
      globalThis.localStorage.getItem(
        'nieve_cgbse_g10_math_height_dist_questions_cgbse-g10-math-c10-ex1'
      )
    );
  });

  it('persists Chapter 11 Similarity in Geometrical Shapes Exercises 1-5 under isolated keys without affecting Ch. 10', () => {
    assert.equal(getRealSimilarityEx1Progress('cbse', CGBSE_CLASS_10_GRADE), null);
    assert.equal(getRealSimilarityEx2Progress('cbse', CGBSE_CLASS_10_GRADE), null);
    assert.equal(getRealSimilarityEx3Progress('cbse', CGBSE_CLASS_10_GRADE), null);
    assert.equal(getRealSimilarityEx4Progress('cbse', CGBSE_CLASS_10_GRADE), null);
    assert.equal(getRealSimilarityEx5Progress('cbse', CGBSE_CLASS_10_GRADE), null);

    // Seed Ch. 10 Ex. 1 to ensure isolation
    submitModuleExerciseAttempt(
      HEIGHT_DIST_STORAGE_KEY_PREFIX,
      'cgbse-g10-math-c10-ex1',
      VERIFIED_HEIGHT_DIST_EX1_QUESTIONS,
      'cgbse-g10-math-c10-ex1-q3',
      { questionType: 'expression', answer: '120 m' }
    );

    submitModuleExerciseAttempt(
      SIMILARITY_STORAGE_KEY_PREFIX,
      'cgbse-g10-math-c11-ex1',
      VERIFIED_SIMILARITY_EX1_QUESTIONS,
      'cgbse-g10-math-c11-ex1-q3',
      { questionType: 'expression', answer: '10.5 km' }
    );
    submitModuleExerciseAttempt(
      SIMILARITY_STORAGE_KEY_PREFIX,
      'cgbse-g10-math-c11-ex2',
      VERIFIED_SIMILARITY_EX2_QUESTIONS,
      'cgbse-g10-math-c11-ex2-q6-1',
      { questionType: 'mcq', selectedOptionId: 'opt-b' }
    );
    submitModuleExerciseAttempt(
      SIMILARITY_STORAGE_KEY_PREFIX,
      'cgbse-g10-math-c11-ex3',
      VERIFIED_SIMILARITY_EX3_QUESTIONS,
      'cgbse-g10-math-c11-ex3-q1-1',
      { questionType: 'dual-input', valueA: '1.7', valueB: '4' }
    );
    submitModuleExerciseAttempt(
      SIMILARITY_STORAGE_KEY_PREFIX,
      'cgbse-g10-math-c11-ex4',
      VERIFIED_SIMILARITY_EX4_QUESTIONS,
      'cgbse-g10-math-c11-ex4-q7',
      { questionType: 'dual-input', valueA: '15', valueB: '9' }
    );
    submitModuleExerciseAttempt(
      SIMILARITY_STORAGE_KEY_PREFIX,
      'cgbse-g10-math-c11-ex5',
      VERIFIED_SIMILARITY_EX5_QUESTIONS,
      'cgbse-g10-math-c11-ex5-q9',
      { questionType: 'dual-input', valueA: '108 inches', valueB: '11500 inches' }
    );

    const ch10Ex1 = getRealHeightDistEx1Progress('cgbse', CGBSE_CLASS_10_GRADE);
    const ch11Ex1 = getRealSimilarityEx1Progress('cgbse', CGBSE_CLASS_10_GRADE);
    const ch11Ex2 = getRealSimilarityEx2Progress('cgbse', CGBSE_CLASS_10_GRADE);
    const ch11Ex3 = getRealSimilarityEx3Progress('cgbse', CGBSE_CLASS_10_GRADE);
    const ch11Ex4 = getRealSimilarityEx4Progress('cgbse', CGBSE_CLASS_10_GRADE);
    const ch11Ex5 = getRealSimilarityEx5Progress('cgbse', CGBSE_CLASS_10_GRADE);
    assert.ok(ch10Ex1 && ch11Ex1 && ch11Ex2 && ch11Ex3 && ch11Ex4 && ch11Ex5);
    assert.equal(ch10Ex1.solvedCount, 1);
    assert.equal(ch11Ex1.solvedCount, 1);
    assert.equal(ch11Ex1.totalQuestions, 3);
    assert.equal(ch11Ex2.solvedCount, 1);
    assert.equal(ch11Ex2.totalQuestions, 10);
    assert.equal(ch11Ex3.solvedCount, 1);
    assert.equal(ch11Ex3.totalQuestions, 10);
    assert.equal(ch11Ex4.solvedCount, 1);
    assert.equal(ch11Ex4.totalQuestions, 9);
    assert.equal(ch11Ex5.solvedCount, 1);
    assert.equal(ch11Ex5.totalQuestions, 10);
    assert.ok(
      globalThis.localStorage.getItem(
        'nieve_cgbse_g10_math_similarity_questions_cgbse-g10-math-c11-ex1'
      )
    );
    assert.ok(
      globalThis.localStorage.getItem(
        'nieve_cgbse_g10_math_similarity_questions_cgbse-g10-math-c11-ex2'
      )
    );
    assert.ok(
      globalThis.localStorage.getItem(
        'nieve_cgbse_g10_math_similarity_questions_cgbse-g10-math-c11-ex3'
      )
    );
    assert.ok(
      globalThis.localStorage.getItem(
        'nieve_cgbse_g10_math_similarity_questions_cgbse-g10-math-c11-ex4'
      )
    );
    assert.ok(
      globalThis.localStorage.getItem(
        'nieve_cgbse_g10_math_similarity_questions_cgbse-g10-math-c11-ex5'
      )
    );
  });

  it('persists Chapter 12 Circle and Tangents Exercises 1-5 under isolated keys without affecting Ch. 11', () => {
    assert.equal(getRealCirclesEx1Progress('cbse', CGBSE_CLASS_10_GRADE), null);
    assert.equal(getRealCirclesEx2Progress('cbse', CGBSE_CLASS_10_GRADE), null);
    assert.equal(getRealCirclesEx3Progress('cbse', CGBSE_CLASS_10_GRADE), null);
    assert.equal(getRealCirclesEx4Progress('cbse', CGBSE_CLASS_10_GRADE), null);
    assert.equal(getRealCirclesEx5Progress('cbse', CGBSE_CLASS_10_GRADE), null);

    // Seed Ch. 11 Ex. 5 to ensure isolation
    submitModuleExerciseAttempt(
      SIMILARITY_STORAGE_KEY_PREFIX,
      'cgbse-g10-math-c11-ex5',
      VERIFIED_SIMILARITY_EX5_QUESTIONS,
      'cgbse-g10-math-c11-ex5-q9',
      { questionType: 'dual-input', valueA: '108 inches', valueB: '11500 inches' }
    );

    submitModuleExerciseAttempt(
      CIRCLES_STORAGE_KEY_PREFIX,
      'cgbse-g10-math-c12-ex1',
      VERIFIED_CIRCLES_EX1_QUESTIONS,
      'cgbse-g10-math-c12-ex1-q4',
      { questionType: 'expression', answer: '15 cm' }
    );
    submitModuleExerciseAttempt(
      CIRCLES_STORAGE_KEY_PREFIX,
      'cgbse-g10-math-c12-ex2',
      VERIFIED_CIRCLES_EX2_QUESTIONS,
      'cgbse-g10-math-c12-ex2-q2',
      { questionType: 'expression', answer: '26 cm' }
    );
    submitModuleExerciseAttempt(
      CIRCLES_STORAGE_KEY_PREFIX,
      'cgbse-g10-math-c12-ex3',
      VERIFIED_CIRCLES_EX3_QUESTIONS,
      'cgbse-g10-math-c12-ex3-q2',
      { questionType: 'expression', answer: '80°' }
    );
    submitModuleExerciseAttempt(
      CIRCLES_STORAGE_KEY_PREFIX,
      'cgbse-g10-math-c12-ex4',
      VERIFIED_CIRCLES_EX4_QUESTIONS,
      'cgbse-g10-math-c12-ex4-q6',
      { questionType: 'dual-input', valueA: '30°', valueB: '20°' }
    );
    submitModuleExerciseAttempt(
      CIRCLES_STORAGE_KEY_PREFIX,
      'cgbse-g10-math-c12-ex5',
      VERIFIED_CIRCLES_EX5_QUESTIONS,
      'cgbse-g10-math-c12-ex5-q2',
      { questionType: 'expression', answer: '40°' }
    );

    const ch11Ex5 = getRealSimilarityEx5Progress('cgbse', CGBSE_CLASS_10_GRADE);
    const ch12Ex1 = getRealCirclesEx1Progress('cgbse', CGBSE_CLASS_10_GRADE);
    const ch12Ex2 = getRealCirclesEx2Progress('cgbse', CGBSE_CLASS_10_GRADE);
    const ch12Ex3 = getRealCirclesEx3Progress('cgbse', CGBSE_CLASS_10_GRADE);
    const ch12Ex4 = getRealCirclesEx4Progress('cgbse', CGBSE_CLASS_10_GRADE);
    const ch12Ex5 = getRealCirclesEx5Progress('cgbse', CGBSE_CLASS_10_GRADE);
    assert.ok(ch11Ex5 && ch12Ex1 && ch12Ex2 && ch12Ex3 && ch12Ex4 && ch12Ex5);
    assert.equal(ch11Ex5.solvedCount, 1);
    assert.equal(ch12Ex1.solvedCount, 1);
    assert.equal(ch12Ex1.totalQuestions, 8);
    assert.equal(ch12Ex2.solvedCount, 1);
    assert.equal(ch12Ex2.totalQuestions, 5);
    assert.equal(ch12Ex3.solvedCount, 1);
    assert.equal(ch12Ex3.totalQuestions, 8);
    assert.equal(ch12Ex4.solvedCount, 1);
    assert.equal(ch12Ex4.totalQuestions, 9);
    assert.equal(ch12Ex5.solvedCount, 1);
    assert.equal(ch12Ex5.totalQuestions, 6);
    assert.ok(
      globalThis.localStorage.getItem(
        'nieve_cgbse_g10_math_circles_questions_cgbse-g10-math-c12-ex1'
      )
    );
    assert.ok(
      globalThis.localStorage.getItem(
        'nieve_cgbse_g10_math_circles_questions_cgbse-g10-math-c12-ex2'
      )
    );
    assert.ok(
      globalThis.localStorage.getItem(
        'nieve_cgbse_g10_math_circles_questions_cgbse-g10-math-c12-ex3'
      )
    );
    assert.ok(
      globalThis.localStorage.getItem(
        'nieve_cgbse_g10_math_circles_questions_cgbse-g10-math-c12-ex4'
      )
    );
    assert.ok(
      globalThis.localStorage.getItem(
        'nieve_cgbse_g10_math_circles_questions_cgbse-g10-math-c12-ex5'
      )
    );
  });

  it('persists Chapter 13 Geometrical Constructions Exercises 1-3 under dedicated keys without affecting Ch. 12', () => {
    assert.equal(getRealConstructionsEx1Progress('cbse', CGBSE_CLASS_10_GRADE), null);
    assert.equal(getRealConstructionsEx2Progress('cbse', CGBSE_CLASS_10_GRADE), null);
    assert.equal(getRealConstructionsEx3Progress('cbse', CGBSE_CLASS_10_GRADE), null);

    submitModuleExerciseAttempt(
      CIRCLES_STORAGE_KEY_PREFIX,
      'cgbse-g10-math-c12-ex5',
      VERIFIED_CIRCLES_EX5_QUESTIONS,
      'cgbse-g10-math-c12-ex5-q2',
      { questionType: 'expression', answer: '40' }
    );

    submitModuleExerciseAttempt(
      CONSTRUCTIONS_STORAGE_KEY_PREFIX,
      'cgbse-g10-math-c13-ex1',
      VERIFIED_CONSTRUCTIONS_EX1_QUESTIONS,
      'cgbse-g10-math-c13-ex1-q5',
      { questionType: 'expression', answer: '180' }
    );
    submitModuleExerciseAttempt(
      CONSTRUCTIONS_STORAGE_KEY_PREFIX,
      'cgbse-g10-math-c13-ex2',
      VERIFIED_CONSTRUCTIONS_EX2_QUESTIONS,
      'cgbse-g10-math-c13-ex2-q2',
      { questionType: 'mcq', selectedOptionId: 'opt-c' }
    );
    submitModuleExerciseAttempt(
      CONSTRUCTIONS_STORAGE_KEY_PREFIX,
      'cgbse-g10-math-c13-ex3',
      VERIFIED_CONSTRUCTIONS_EX3_QUESTIONS,
      'cgbse-g10-math-c13-ex3-q5',
      { questionType: 'mcq', selectedOptionId: 'opt-a' }
    );

    const ch12Ex5 = getRealCirclesEx5Progress('cgbse', CGBSE_CLASS_10_GRADE);
    const ch13Ex1 = getRealConstructionsEx1Progress('cgbse', CGBSE_CLASS_10_GRADE);
    const ch13Ex2 = getRealConstructionsEx2Progress('cgbse', CGBSE_CLASS_10_GRADE);
    const ch13Ex3 = getRealConstructionsEx3Progress('cgbse', CGBSE_CLASS_10_GRADE);
    assert.ok(ch12Ex5 && ch13Ex1 && ch13Ex2 && ch13Ex3);
    assert.equal(ch12Ex5.solvedCount, 1);
    assert.equal(ch13Ex1.solvedCount, 1);
    assert.equal(ch13Ex1.totalQuestions, 6);
    assert.equal(ch13Ex2.solvedCount, 1);
    assert.equal(ch13Ex2.totalQuestions, 4);
    assert.equal(ch13Ex3.solvedCount, 1);
    assert.equal(ch13Ex3.totalQuestions, 12);
    assert.ok(
      globalThis.localStorage.getItem(
        'nieve_cgbse_g10_math_constructions_questions_cgbse-g10-math-c13-ex1'
      )
    );
    assert.ok(
      globalThis.localStorage.getItem(
        'nieve_cgbse_g10_math_constructions_questions_cgbse-g10-math-c13-ex2'
      )
    );
    assert.ok(
      globalThis.localStorage.getItem(
        'nieve_cgbse_g10_math_constructions_questions_cgbse-g10-math-c13-ex3'
      )
    );
  });

  it('persists Chapter 14 Proof of Mathematical Statements Exercises 1-3 under dedicated keys without affecting Ch. 13', () => {
    assert.equal(getRealProofsEx1Progress('cbse', CGBSE_CLASS_10_GRADE), null);
    assert.equal(getRealProofsEx2Progress('cbse', CGBSE_CLASS_10_GRADE), null);
    assert.equal(getRealProofsEx3Progress('cbse', CGBSE_CLASS_10_GRADE), null);

    submitModuleExerciseAttempt(
      CONSTRUCTIONS_STORAGE_KEY_PREFIX,
      'cgbse-g10-math-c13-ex3',
      VERIFIED_CONSTRUCTIONS_EX3_QUESTIONS,
      'cgbse-g10-math-c13-ex3-q5',
      { questionType: 'mcq', selectedOptionId: 'opt-a' }
    );

    submitModuleExerciseAttempt(
      PROOFS_STORAGE_KEY_PREFIX,
      'cgbse-g10-math-c14-ex1',
      VERIFIED_PROOFS_EX1_QUESTIONS,
      'cgbse-g10-math-c14-ex1-q5-5',
      { questionType: 'dual-input', valueA: '-5', valueB: '5' }
    );
    submitModuleExerciseAttempt(
      PROOFS_STORAGE_KEY_PREFIX,
      'cgbse-g10-math-c14-ex2',
      VERIFIED_PROOFS_EX2_QUESTIONS,
      'cgbse-g10-math-c14-ex2-q2b',
      { questionType: 'mcq', selectedOptionId: 'opt-b' }
    );
    submitModuleExerciseAttempt(
      PROOFS_STORAGE_KEY_PREFIX,
      'cgbse-g10-math-c14-ex3',
      VERIFIED_PROOFS_EX3_QUESTIONS,
      'cgbse-g10-math-c14-ex3-q5',
      { questionType: 'mcq', selectedOptionId: 'opt-c' }
    );

    const ch13Ex3 = getRealConstructionsEx3Progress('cgbse', CGBSE_CLASS_10_GRADE);
    const ch14Ex1 = getRealProofsEx1Progress('cgbse', CGBSE_CLASS_10_GRADE);
    const ch14Ex2 = getRealProofsEx2Progress('cgbse', CGBSE_CLASS_10_GRADE);
    const ch14Ex3 = getRealProofsEx3Progress('cgbse', CGBSE_CLASS_10_GRADE);
    assert.ok(ch13Ex3 && ch14Ex1 && ch14Ex2 && ch14Ex3);
    assert.equal(ch13Ex3.solvedCount, 1);
    assert.equal(ch14Ex1.solvedCount, 1);
    assert.equal(ch14Ex1.totalQuestions, 15);
    assert.equal(ch14Ex2.solvedCount, 1);
    assert.equal(ch14Ex2.totalQuestions, 12);
    assert.equal(ch14Ex3.solvedCount, 1);
    assert.equal(ch14Ex3.totalQuestions, 5);
    assert.ok(
      globalThis.localStorage.getItem(
        'nieve_cgbse_g10_math_proofs_questions_cgbse-g10-math-c14-ex1'
      )
    );
    assert.ok(
      globalThis.localStorage.getItem(
        'nieve_cgbse_g10_math_proofs_questions_cgbse-g10-math-c14-ex2'
      )
    );
    assert.ok(
      globalThis.localStorage.getItem(
        'nieve_cgbse_g10_math_proofs_questions_cgbse-g10-math-c14-ex3'
      )
    );
  });

  it('persists Chapter 15 Surface Area and Volume of Solids Exercises 1-5 under dedicated keys without affecting Ch. 14', () => {
    assert.equal(getRealSolidsEx1Progress('cbse', CGBSE_CLASS_10_GRADE), null);
    assert.equal(getRealSolidsEx2Progress('cbse', CGBSE_CLASS_10_GRADE), null);
    assert.equal(getRealSolidsEx3Progress('cbse', CGBSE_CLASS_10_GRADE), null);
    assert.equal(getRealSolidsEx4Progress('cbse', CGBSE_CLASS_10_GRADE), null);
    assert.equal(getRealSolidsEx5Progress('cbse', CGBSE_CLASS_10_GRADE), null);

    submitModuleExerciseAttempt(
      PROOFS_STORAGE_KEY_PREFIX,
      'cgbse-g10-math-c14-ex3',
      VERIFIED_PROOFS_EX3_QUESTIONS,
      'cgbse-g10-math-c14-ex3-q5',
      { questionType: 'mcq', selectedOptionId: 'opt-c' }
    );

    submitModuleExerciseAttempt(
      SOLIDS_STORAGE_KEY_PREFIX,
      'cgbse-g10-math-c15-ex1',
      VERIFIED_SOLIDS_EX1_QUESTIONS,
      VERIFIED_SOLIDS_EX1_QUESTIONS[0].id,
      VERIFIED_SOLIDS_EX1_QUESTIONS[0].questionType === 'expression'
        ? { questionType: 'expression', answer: VERIFIED_SOLIDS_EX1_QUESTIONS[0].expectedAnswer }
        : VERIFIED_SOLIDS_EX1_QUESTIONS[0].questionType === 'mcq'
          ? { questionType: 'mcq', selectedOptionId: VERIFIED_SOLIDS_EX1_QUESTIONS[0].correctOptionId }
          : {
              questionType: 'dual-input',
              valueA: (VERIFIED_SOLIDS_EX1_QUESTIONS[0] as { fieldA: { expected: string } }).fieldA.expected,
              valueB: (VERIFIED_SOLIDS_EX1_QUESTIONS[0] as { fieldB: { expected: string } }).fieldB.expected,
            }
    );
    submitModuleExerciseAttempt(
      SOLIDS_STORAGE_KEY_PREFIX,
      'cgbse-g10-math-c15-ex2',
      VERIFIED_SOLIDS_EX2_QUESTIONS,
      'cgbse-g10-math-c15-ex2-q4',
      { questionType: 'expression', answer: '68.75' }
    );
    submitModuleExerciseAttempt(
      SOLIDS_STORAGE_KEY_PREFIX,
      'cgbse-g10-math-c15-ex3',
      VERIFIED_SOLIDS_EX3_QUESTIONS,
      'cgbse-g10-math-c15-ex3-q2',
      { questionType: 'mcq', selectedOptionId: 'opt-b' }
    );
    submitModuleExerciseAttempt(
      SOLIDS_STORAGE_KEY_PREFIX,
      'cgbse-g10-math-c15-ex4',
      VERIFIED_SOLIDS_EX4_QUESTIONS,
      'cgbse-g10-math-c15-ex4-q8',
      { questionType: 'expression', answer: '179.67' }
    );
    submitModuleExerciseAttempt(
      SOLIDS_STORAGE_KEY_PREFIX,
      'cgbse-g10-math-c15-ex5',
      VERIFIED_SOLIDS_EX5_QUESTIONS,
      'cgbse-g10-math-c15-ex5-q5',
      { questionType: 'expression', answer: '70.04' }
    );

    const ch14Ex3 = getRealProofsEx3Progress('cgbse', CGBSE_CLASS_10_GRADE);
    const ch15Ex1 = getRealSolidsEx1Progress('cgbse', CGBSE_CLASS_10_GRADE);
    const ch15Ex2 = getRealSolidsEx2Progress('cgbse', CGBSE_CLASS_10_GRADE);
    const ch15Ex3 = getRealSolidsEx3Progress('cgbse', CGBSE_CLASS_10_GRADE);
    const ch15Ex4 = getRealSolidsEx4Progress('cgbse', CGBSE_CLASS_10_GRADE);
    const ch15Ex5 = getRealSolidsEx5Progress('cgbse', CGBSE_CLASS_10_GRADE);
    assert.ok(ch14Ex3 && ch15Ex1 && ch15Ex2 && ch15Ex3 && ch15Ex4 && ch15Ex5);
    assert.equal(ch14Ex3.solvedCount, 1);
    assert.equal(ch15Ex1.solvedCount, 1);
    assert.equal(ch15Ex1.totalQuestions, 3);
    assert.equal(ch15Ex2.solvedCount, 1);
    assert.equal(ch15Ex2.totalQuestions, 16);
    assert.equal(ch15Ex3.solvedCount, 1);
    assert.equal(ch15Ex3.totalQuestions, 11);
    assert.equal(ch15Ex4.solvedCount, 1);
    assert.equal(ch15Ex4.totalQuestions, 13);
    assert.equal(ch15Ex5.solvedCount, 1);
    assert.equal(ch15Ex5.totalQuestions, 5);
    for (let i = 1; i <= 5; i++) {
      assert.ok(
        globalThis.localStorage.getItem(
          `nieve_cgbse_g10_math_solids_questions_cgbse-g10-math-c15-ex${i}`
        )
      );
    }
  });

  it('persists Chapter 16 Data Analysis Exercises 1-2 under dedicated keys without affecting Ch. 15', () => {
    assert.equal(getRealDataAnalysisEx1Progress('cbse', CGBSE_CLASS_10_GRADE), null);
    assert.equal(getRealDataAnalysisEx2Progress('cbse', CGBSE_CLASS_10_GRADE), null);

    submitModuleExerciseAttempt(
      SOLIDS_STORAGE_KEY_PREFIX,
      'cgbse-g10-math-c15-ex5',
      VERIFIED_SOLIDS_EX5_QUESTIONS,
      'cgbse-g10-math-c15-ex5-q5',
      { questionType: 'expression', answer: '70.04' }
    );

    submitModuleExerciseAttempt(
      DATA_ANALYSIS_STORAGE_KEY_PREFIX,
      'cgbse-g10-math-c16-ex1',
      VERIFIED_DATA_ANALYSIS_EX1_QUESTIONS,
      'cgbse-g10-math-c16-ex1-q2',
      { questionType: 'expression', answer: '278.47' }
    );
    submitModuleExerciseAttempt(
      DATA_ANALYSIS_STORAGE_KEY_PREFIX,
      'cgbse-g10-math-c16-ex2',
      VERIFIED_DATA_ANALYSIS_EX2_QUESTIONS,
      'cgbse-g10-math-c16-ex2-q5',
      { questionType: 'expression', answer: '31.56' }
    );

    const ch15Ex5 = getRealSolidsEx5Progress('cgbse', CGBSE_CLASS_10_GRADE);
    const ch16Ex1 = getRealDataAnalysisEx1Progress('cgbse', CGBSE_CLASS_10_GRADE);
    const ch16Ex2 = getRealDataAnalysisEx2Progress('cgbse', CGBSE_CLASS_10_GRADE);
    assert.ok(ch15Ex5 && ch16Ex1 && ch16Ex2);
    assert.equal(ch15Ex5.solvedCount, 1);
    assert.equal(ch16Ex1.solvedCount, 1);
    assert.equal(ch16Ex1.totalQuestions, 13);
    assert.equal(ch16Ex2.solvedCount, 1);
    assert.equal(ch16Ex2.totalQuestions, 5);
    assert.ok(
      globalThis.localStorage.getItem(
        'nieve_cgbse_g10_math_data_analysis_questions_cgbse-g10-math-c16-ex1'
      )
    );
    assert.ok(
      globalThis.localStorage.getItem(
        'nieve_cgbse_g10_math_data_analysis_questions_cgbse-g10-math-c16-ex2'
      )
    );
  });
});
