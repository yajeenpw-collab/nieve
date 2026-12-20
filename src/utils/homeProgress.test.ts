import { describe, it, beforeEach, afterEach } from 'node:test';
import assert from 'node:assert/strict';
import {
  CGBSE_CLASS_10_GRADE,
  formatBoardClassLabel,
  getPolynomialsEx1ResumeTarget,
  getRealExercise1Progress,
  hasLiveSubjectContent,
} from './homeProgress';
import {
  submitDivisionAttempt,
  submitExerciseAttempt,
} from '../data/cgbseClass10MathPolynomialsData';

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
});
