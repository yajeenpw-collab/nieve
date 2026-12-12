import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  buildHistoryHash,
  createHistoryState,
  getHistoryStateKey,
  isHistoryStateBoardConsistent,
  parseInitialHash,
  sanitizeHistoryState,
} from './navigationHistory';
import { Chapter, Grade, Subject, Topic } from '../types/academic';

const cgbseGrade10: Grade = {
  id: 'cgbse-g10',
  level: 10,
  name: 'Class 10',
  description: 'Secondary board examination year',
  group: 'secondary',
};

const cgbseMath: Subject = {
  id: 'cgbse-g10-math',
  gradeId: 'cgbse-g10',
  name: 'Mathematics',
  description: 'Polynomials, Geometry, and Data Analysis.',
  iconName: 'Calculator',
  colorTheme: 'blue',
  totalChapters: 16,
};

const cgbsePolynomials: Chapter = {
  id: 'cgbse-g10-math-c1',
  subjectId: 'cgbse-g10-math',
  name: 'Polynomials',
  description: 'Chapter 1: Polynomials',
  order: 1,
  totalTopics: 4,
};

const cgbseEx1: Topic = {
  id: 'cgbse-g10-math-c1-ex1',
  chapterId: 'cgbse-g10-math-c1',
  name: 'Exercise 1',
  description: 'Polynomial division',
  order: 1,
  durationMinutes: 40,
  type: 'interactive',
};

describe('navigationHistory utilities', () => {
  it('builds clean hash URLs across all drill-down levels', () => {
    const home = createHistoryState({
      section: 'home',
      board: 'cgbse',
      grade: null,
      stream: null,
      subject: null,
      chapter: null,
      topic: null,
    });
    assert.equal(buildHistoryHash(home), '#/home');

    const classesRoot = createHistoryState({
      section: 'classes',
      board: 'cgbse',
      grade: null,
      stream: null,
      subject: null,
      chapter: null,
      topic: null,
    });
    assert.equal(buildHistoryHash(classesRoot), '#/classes/cgbse');

    const ex1 = createHistoryState({
      section: 'classes',
      board: 'cgbse',
      grade: cgbseGrade10,
      stream: null,
      subject: cgbseMath,
      chapter: cgbsePolynomials,
      topic: cgbseEx1,
    });
    assert.equal(
      buildHistoryHash(ex1),
      '#/classes/cgbse/cgbse-g10/cgbse-g10-math/cgbse-g10-math-c1/cgbse-g10-math-c1-ex1'
    );
  });

  it('strictly blocks CGBSE curriculum entities from hydrating under CBSE', () => {
    const leakedRaw = {
      __nieveHistory: true,
      section: 'classes',
      board: 'cbse',
      grade: cgbseGrade10,
      stream: null,
      subject: cgbseMath,
      chapter: cgbsePolynomials,
      topic: cgbseEx1,
    };

    assert.equal(
      isHistoryStateBoardConsistent({
        section: 'classes',
        board: 'cbse',
        grade: cgbseGrade10,
        stream: null,
        subject: cgbseMath,
        chapter: cgbsePolynomials,
        topic: cgbseEx1,
      }),
      false
    );

    const sanitized = sanitizeHistoryState(leakedRaw);
    assert.ok(sanitized);
    assert.equal(sanitized.board, 'cbse');
    assert.equal(sanitized.grade, null);
    assert.equal(sanitized.subject, null);
    assert.equal(sanitized.chapter, null);
    assert.equal(sanitized.topic, null);
    assert.equal(buildHistoryHash(sanitized), '#/classes/cbse');
  });

  it('deduplicates identical snapshots and parses initial hash safely', () => {
    const a = createHistoryState({
      section: 'classes',
      board: 'cgbse',
      grade: cgbseGrade10,
      stream: null,
      subject: cgbseMath,
      chapter: null,
      topic: null,
    });
    const b = createHistoryState({
      section: 'classes',
      board: 'cgbse',
      grade: { ...cgbseGrade10 },
      stream: null,
      subject: { ...cgbseMath },
      chapter: null,
      topic: null,
    });
    assert.equal(getHistoryStateKey(a), getHistoryStateKey(b));

    assert.deepEqual(parseInitialHash('#/classes/cbse/cbse-g11'), {
      section: 'classes',
      board: 'cbse',
    });
    assert.deepEqual(parseInitialHash('#/nieve-ai'), {
      section: 'nieve-ai',
    });
    assert.deepEqual(parseInitialHash('#/invalid-section'), {});
  });

  it('rejects non-NIEVE history payloads on popstate', () => {
    assert.equal(sanitizeHistoryState(null), null);
    assert.equal(sanitizeHistoryState({ section: 'home', board: 'cgbse' }), null);
    assert.equal(
      sanitizeHistoryState({ __nieveHistory: true, section: 'bogus', board: 'cgbse' }),
      null
    );
  });
});
