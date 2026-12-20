import test from 'node:test';
import assert from 'node:assert/strict';
import {
  fetchGrades,
  fetchSubjectsByGrade,
  fetchChaptersBySubject,
  fetchTopicsByChapter,
  fetchLessonByTopic,
} from './mockAcademicData';
import { buildStableChapterId, isValidGrade } from '../utils/academicValidation';
import {
  checkDivisionAnswer,
  evaluateExerciseQuestion,
  VERIFIED_EXERCISE_1_QUESTIONS,
  VERIFIED_EXERCISE_2_QUESTIONS,
  VERIFIED_EXERCISE_3_QUESTIONS,
} from './cgbseClass10MathPolynomialsData';

test('CBSE and CGBSE remain strictly isolated across Classes 1-12 and all streams', async () => {
  const streams = ['science', 'commerce', 'humanities'] as const;

  for (let level = 1; level <= 10; level++) {
    const cbseSubjects = await fetchSubjectsByGrade(`cbse-g${level}`, 'cbse');
    assert.deepEqual(cbseSubjects, [], `Expected CBSE Class ${level} to be isolated and empty`);

    const cgbseSubjects = await fetchSubjectsByGrade(`cgbse-g${level}`, 'cgbse');
    assert.ok(cgbseSubjects.length > 0, `Expected CGBSE Class ${level} to have authored subjects`);
    assert.ok(
      cgbseSubjects.every((s) => s.id.startsWith('cgbse-')),
      `All CGBSE Class ${level} subjects must carry cgbse- prefix`
    );
  }

  for (const gradeNum of ['g11', 'g12'] as const) {
    for (const stream of streams) {
      const cbseSubjects = await fetchSubjectsByGrade(`cbse-${gradeNum}`, 'cbse', stream);
      assert.deepEqual(
        cbseSubjects,
        [],
        `CBSE ${gradeNum} ${stream} must NOT fall back to shared mock subjects`
      );
    }

    const cgbseSci = await fetchSubjectsByGrade(`cgbse-${gradeNum}`, 'cgbse', 'science');
    assert.ok(cgbseSci.length > 0, `CGBSE ${gradeNum} science should return authored subjects`);

    const cgbseCom = await fetchSubjectsByGrade(`cgbse-${gradeNum}`, 'cgbse', 'commerce');
    assert.deepEqual(cgbseCom, [], `CGBSE ${gradeNum} commerce must NOT fall back to shared mock subjects`);

    const cgbseHum = await fetchSubjectsByGrade(`cgbse-${gradeNum}`, 'cgbse', 'humanities');
    assert.deepEqual(cgbseHum, [], `CGBSE ${gradeNum} humanities must NOT fall back to shared mock subjects`);
  }

  // Mismatched board prefix must never leak data
  const crossBoardLeak = await fetchSubjectsByGrade('cgbse-g10', 'cbse');
  assert.deepEqual(crossBoardLeak, []);
});

test('Chapters have deterministic totalTopics (no Math.random) and order-independent stable IDs', async () => {
  const run1 = await fetchChaptersBySubject('cgbse-g10-math', 'Mathematics', 'cgbse', 16);
  const run2 = await fetchChaptersBySubject('cgbse-g10-math', 'Mathematics', 'cgbse', 16);

  assert.equal(run1.length, 16);
  assert.deepEqual(run1, run2);

  // Legacy IDs preserved for existing modules
  assert.equal(run1[0].id, 'cgbse-g10-math-c1');
  assert.equal(run1[0].totalTopics, 4);

  const hinChapters = await fetchChaptersBySubject('cgbse-g10-hin', 'Hindi', 'cgbse', 24);
  assert.equal(hinChapters[0].id, 'cgbse-g10-hin-c1');
  assert.equal(hinChapters[0].totalTopics, 4);

  // Other chapters are stable and not positional (-c2, -c3)
  assert.notEqual(run1[1].id, 'cgbse-g10-math-c2');
  assert.equal(
    buildStableChapterId('cgbse-g10-math', 'Quadratic Equation in one variable'),
    run1[2].id
  );
  // Unicode titles also produce deterministic IDs
  assert.equal(
    buildStableChapterId('cgbse-g10-hin', 'माटीवाली'),
    buildStableChapterId('cgbse-g10-hin', 'माटीवाली')
  );
});

test('No cross-board fallback chapters, topics, or placeholder lessons are fabricated', async () => {
  const cbseChapters = await fetchChaptersBySubject('cbse-g11-science-phy', 'Physics', 'cbse', 14);
  assert.deepEqual(cbseChapters, []);

  // Unauthored CGBSE Class 8 Social Science returns empty instead of synthetic chapters
  const unauthoredCgbse = await fetchChaptersBySubject('cgbse-g8-sst', 'Social Science', 'cgbse', 15);
  assert.deepEqual(unauthoredCgbse, []);

  // Authored Math Ch 1 returns its 4 exercises; unauthored chapters return []
  const polyTopics = await fetchTopicsByChapter('cgbse-g10-math-c1', 'Polynomials', 'cgbse', 4);
  assert.equal(polyTopics.length, 4);
  assert.equal(polyTopics[0].id, 'cgbse-g10-math-c1-ex1');

  const cbsePolyTopics = await fetchTopicsByChapter('cgbse-g10-math-c1', 'Polynomials', 'cbse', 4);
  assert.deepEqual(cbsePolyTopics, []);

  const unauthoredTopics = await fetchTopicsByChapter('cgbse-g10-math-graph-123', 'Graph', 'cgbse', 0);
  assert.deepEqual(unauthoredTopics, []);

  // No generic Rickroll lesson fallback
  const lesson = await fetchLessonByTopic('cbse-g10-math-c1-t1', 'Any Topic', 'cbse');
  assert.equal(lesson, null);
});

test('fetchGrades prefixes every grade with the requested board', async () => {
  const cgbseGrades = await fetchGrades('cgbse');
  const cbseGrades = await fetchGrades('cbse');
  assert.equal(cgbseGrades.length, 12);
  assert.equal(cbseGrades.length, 12);
  assert.ok(cgbseGrades.every((g) => g.id.startsWith('cgbse-')));
  assert.ok(cbseGrades.every((g) => g.id.startsWith('cbse-')));
});

test('isValidGrade rejects corrupted localStorage payloads and accepts valid Grade objects', () => {
  assert.equal(isValidGrade(null), false);
  assert.equal(isValidGrade('not-an-object'), false);
  assert.equal(isValidGrade({ id: 123, name: 'Class 10' }), false);
  assert.equal(
    isValidGrade({ id: 'cgbse-g10', name: 'Class 10', description: 'Board year', level: 10, group: 'invalid' }),
    false
  );
  assert.equal(
    isValidGrade({ id: 'cgbse-g10', name: 'Class 10', description: 'Board year', level: 10, group: 'secondary' }),
    true
  );
});

test('All 12 verified Exercise 1 questions (Q1-Q12) evaluate accurately via evaluateExerciseQuestion', () => {
  assert.equal(VERIFIED_EXERCISE_1_QUESTIONS.length, 12);

  for (const q of VERIFIED_EXERCISE_1_QUESTIONS) {
    if (q.questionType === 'division') {
      const legacyRes = checkDivisionAnswer(q, q.expectedQuotient, q.expectedRemainder);
      assert.equal(
        legacyRes.isCorrect,
        true,
        `Expected division Q${q.questionNumber} to validate via checkDivisionAnswer`
      );
      const genericRes = evaluateExerciseQuestion(q, {
        questionType: 'division',
        quotient: q.expectedQuotient,
        remainder: q.expectedRemainder,
      });
      assert.equal(
        genericRes.isCorrect,
        true,
        `Expected division Q${q.questionNumber} to validate via evaluateExerciseQuestion`
      );
    } else if (q.questionType === 'prove-division') {
      const res = evaluateExerciseQuestion(q, {
        questionType: 'prove-division',
        quotient: q.expectedQuotient,
        remainder: q.expectedRemainder,
      });
      assert.equal(res.isCorrect, true, `Expected prove-division Q${q.questionNumber} to validate`);
    } else if (q.questionType === 'expression') {
      const res = evaluateExerciseQuestion(q, {
        questionType: 'expression',
        answer: q.expectedAnswer,
      });
      assert.equal(res.isCorrect, true, `Expected expression Q${q.questionNumber} to validate`);
    } else if (q.questionType === 'verify-boolean') {
      const res = evaluateExerciseQuestion(q, {
        questionType: 'verify-boolean',
        choice: q.expectedChoice,
        remainder: q.expectedRemainder,
      });
      assert.equal(res.isCorrect, true, `Expected verify-boolean Q${q.questionNumber} to validate`);
    } else if (q.questionType === 'mcq') {
      const res = evaluateExerciseQuestion(q, {
        questionType: 'mcq',
        selectedOptionId: q.correctOptionId,
      });
      assert.equal(res.isCorrect, true, `Expected mcq Q${q.questionNumber} to validate`);
    }
  }
});

test('All 17 verified Exercise 2 questions evaluate accurately via evaluateExerciseQuestion', () => {
  assert.equal(VERIFIED_EXERCISE_2_QUESTIONS.length, 17);

  for (const q of VERIFIED_EXERCISE_2_QUESTIONS) {
    if (q.questionType === 'expression') {
      const res = evaluateExerciseQuestion(q, {
        questionType: 'expression',
        answer: q.expectedAnswer,
      });
      assert.equal(
        res.isCorrect,
        true,
        `Expected Exercise 2 Q${q.shortLabel || q.questionNumber} (${q.expectedAnswer}) to validate`
      );
    } else if (q.questionType === 'verify-boolean') {
      const correctRes = evaluateExerciseQuestion(q, {
        questionType: 'verify-boolean',
        choice: q.expectedChoice,
        remainder: q.expectedRemainder,
      });
      assert.equal(
        correctRes.isCorrect,
        true,
        `Expected Exercise 2 Q${q.shortLabel || q.questionNumber} to validate`
      );

      const wrongChoiceRes = evaluateExerciseQuestion(q, {
        questionType: 'verify-boolean',
        choice: q.expectedChoice === 'yes' ? 'no' : 'yes',
        remainder: q.expectedRemainder,
      });
      assert.equal(wrongChoiceRes.isCorrect, false);
      assert.equal(wrongChoiceRes.choiceCorrect, false);
      assert.equal(wrongChoiceRes.remainderCorrect, true);

      const wrongRemainderRes = evaluateExerciseQuestion(q, {
        questionType: 'verify-boolean',
        choice: q.expectedChoice,
        remainder: '999',
      });
      assert.equal(wrongRemainderRes.isCorrect, false);
      assert.equal(wrongRemainderRes.choiceCorrect, true);
      assert.equal(wrongRemainderRes.remainderCorrect, false);
    }
  }

  // Spot-check spaced rational fraction inputs (Q1(ii) and Q1(v))
  const q1ii = VERIFIED_EXERCISE_2_QUESTIONS.find((q) => q.shortLabel === '1(ii)');
  const q1v = VERIFIED_EXERCISE_2_QUESTIONS.find((q) => q.shortLabel === '1(v)');
  assert.ok(q1ii && q1ii.questionType === 'expression');
  assert.ok(q1v && q1v.questionType === 'expression');
  assert.equal(
    evaluateExerciseQuestion(q1ii, { questionType: 'expression', answer: '51 / 8' }).isCorrect,
    true
  );
  assert.equal(
    evaluateExerciseQuestion(q1v, { questionType: 'expression', answer: '269 / 27' }).isCorrect,
    true
  );
});

test('All 12 verified Exercise 3 questions evaluate accurately via evaluateExerciseQuestion', () => {
  assert.equal(VERIFIED_EXERCISE_3_QUESTIONS.length, 12);

  for (const q of VERIFIED_EXERCISE_3_QUESTIONS) {
    if (q.questionType === 'expression') {
      assert.equal(q.matchMode, 'factored', `Expected Exercise 3 Q${q.questionNumber} to use factored matchMode`);
      assert.equal(q.answerPlaceholder, 'Enter factored form');
      const res = evaluateExerciseQuestion(q, {
        questionType: 'expression',
        answer: q.expectedAnswer,
      });
      assert.equal(
        res.isCorrect,
        true,
        `Expected Exercise 3 Q${q.questionNumber} (${q.expectedAnswer}) to validate`
      );
    } else if (q.questionType === 'mcq') {
      const correctRes = evaluateExerciseQuestion(q, {
        questionType: 'mcq',
        selectedOptionId: 'opt-a',
      });
      assert.equal(correctRes.isCorrect, true, `Expected Exercise 3 Q${q.questionNumber} option A to validate`);

      for (const wrongOptId of ['opt-b', 'opt-c', 'opt-d']) {
        const wrongRes = evaluateExerciseQuestion(q, {
          questionType: 'mcq',
          selectedOptionId: wrongOptId,
        });
        assert.equal(
          wrongRes.isCorrect,
          false,
          `Expected Exercise 3 Q${q.questionNumber} option ${wrongOptId} to be rejected`
        );
      }
    }
  }

  const byNum = (n: number) => VERIFIED_EXERCISE_3_QUESTIONS.find((q) => q.questionNumber === n)!;

  // Reversed factor order and commutative term order
  assert.equal(
    evaluateExerciseQuestion(byNum(1), { questionType: 'expression', answer: '(x + 1)(x - 4)' }).isCorrect,
    true
  );
  assert.equal(
    evaluateExerciseQuestion(byNum(3), { questionType: 'expression', answer: '(x - 3)(4 + x)' }).isCorrect,
    true
  );

  // Square vs expanded repeated factors
  assert.equal(
    evaluateExerciseQuestion(byNum(2), { questionType: 'expression', answer: '(x + 1)^2' }).isCorrect,
    true
  );
  assert.equal(
    evaluateExerciseQuestion(byNum(2), { questionType: 'expression', answer: '(x + 1)²' }).isCorrect,
    true
  );
  assert.equal(
    evaluateExerciseQuestion(byNum(8), { questionType: 'expression', answer: '12(x - 1)²' }).isCorrect,
    true
  );
  assert.equal(
    evaluateExerciseQuestion(byNum(8), { questionType: 'expression', answer: '12(x - 1)^2' }).isCorrect,
    true
  );
  assert.equal(
    evaluateExerciseQuestion(byNum(12), { questionType: 'expression', answer: '(12x + 1)(12x + 1)' }).isCorrect,
    true
  );
  assert.equal(
    evaluateExerciseQuestion(byNum(12), { questionType: 'expression', answer: '(12x + 1)²' }).isCorrect,
    true
  );

  // Unfactored inputs must be rejected
  assert.equal(
    evaluateExerciseQuestion(byNum(1), { questionType: 'expression', answer: 'x^2 - 3x - 4' }).isCorrect,
    false
  );
  assert.equal(
    evaluateExerciseQuestion(byNum(8), { questionType: 'expression', answer: '12(x^2 - 2x + 1)' }).isCorrect,
    false
  );
});
