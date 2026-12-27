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
  VERIFIED_EXERCISE_4_QUESTIONS,
} from './cgbseClass10MathPolynomialsData';
import {
  VERIFIED_LINEAR_EQ_EX1_QUESTIONS,
  VERIFIED_LINEAR_EQ_EX2_QUESTIONS,
  VERIFIED_LINEAR_EQ_EX3_QUESTIONS,
} from './cgbseClass10MathLinearEqData';
import {
  VERIFIED_QUADRATIC_EQ_EX1_QUESTIONS,
  VERIFIED_QUADRATIC_EQ_EX2_QUESTIONS,
  VERIFIED_QUADRATIC_EQ_EX3_QUESTIONS,
  VERIFIED_QUADRATIC_EQ_EX4_QUESTIONS,
  VERIFIED_QUADRATIC_EQ_EX5_QUESTIONS,
} from './cgbseClass10MathQuadraticEqData';
import {
  VERIFIED_ARITHMETIC_PROG_EX1_QUESTIONS,
  VERIFIED_ARITHMETIC_PROG_EX2_QUESTIONS,
  VERIFIED_ARITHMETIC_PROG_EX3_QUESTIONS,
} from './cgbseClass10MathArithmeticProgData';
import {
  VERIFIED_RATIO_PROP_EX1_QUESTIONS,
  VERIFIED_RATIO_PROP_EX2_QUESTIONS,
  VERIFIED_RATIO_PROP_EX3_QUESTIONS,
} from './cgbseClass10MathRatioPropData';
import {
  VERIFIED_COORD_GEOM_EX1_QUESTIONS,
  VERIFIED_COORD_GEOM_EX2_QUESTIONS,
  VERIFIED_COORD_GEOM_EX3_QUESTIONS,
} from './cgbseClass10MathCoordGeomData';
import { VERIFIED_GRAPHS_EX1_QUESTIONS } from './cgbseClass10MathGraphsData';
import {
  VERIFIED_BANKING_TAX_EX1_QUESTIONS,
  VERIFIED_BANKING_TAX_EX2_QUESTIONS,
} from './cgbseClass10MathBankingTaxData';
import {
  VERIFIED_TRIGO_EX1_QUESTIONS,
  VERIFIED_TRIGO_EX2_QUESTIONS,
  VERIFIED_TRIGO_EX3_QUESTIONS,
} from './cgbseClass10MathTrigoData';
import { VERIFIED_HEIGHT_DIST_EX1_QUESTIONS } from './cgbseClass10MathHeightDistData';
import {
  VERIFIED_SIMILARITY_EX1_QUESTIONS,
  VERIFIED_SIMILARITY_EX2_QUESTIONS,
  VERIFIED_SIMILARITY_EX3_QUESTIONS,
  VERIFIED_SIMILARITY_EX4_QUESTIONS,
  VERIFIED_SIMILARITY_EX5_QUESTIONS,
} from './cgbseClass10MathSimilarityData';
import {
  VERIFIED_CIRCLES_EX1_QUESTIONS,
  VERIFIED_CIRCLES_EX2_QUESTIONS,
  VERIFIED_CIRCLES_EX3_QUESTIONS,
  VERIFIED_CIRCLES_EX4_QUESTIONS,
  VERIFIED_CIRCLES_EX5_QUESTIONS,
} from './cgbseClass10MathCirclesData';
import {
  VERIFIED_CONSTRUCTIONS_EX1_QUESTIONS,
  VERIFIED_CONSTRUCTIONS_EX2_QUESTIONS,
  VERIFIED_CONSTRUCTIONS_EX3_QUESTIONS,
} from './cgbseClass10MathConstructionsData';
import {
  VERIFIED_PROOFS_EX1_QUESTIONS,
  VERIFIED_PROOFS_EX2_QUESTIONS,
  VERIFIED_PROOFS_EX3_QUESTIONS,
} from './cgbseClass10MathProofsData';
import {
  VERIFIED_SOLIDS_EX1_QUESTIONS,
  VERIFIED_SOLIDS_EX2_QUESTIONS,
  VERIFIED_SOLIDS_EX3_QUESTIONS,
  VERIFIED_SOLIDS_EX4_QUESTIONS,
  VERIFIED_SOLIDS_EX5_QUESTIONS,
} from './cgbseClass10MathSolidsData';
import {
  VERIFIED_DATA_ANALYSIS_EX1_QUESTIONS,
  VERIFIED_DATA_ANALYSIS_EX2_QUESTIONS,
} from './cgbseClass10MathDataAnalysisData';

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

  // Legacy IDs preserved for live Chapters 2-12; unbuilt chapters remain order-independent
  assert.equal(run1[1].id, 'cgbse-g10-math-c2');
  assert.equal(run1[2].id, 'cgbse-g10-math-c3');
  assert.equal(run1[3].id, 'cgbse-g10-math-c4');
  assert.equal(run1[4].id, 'cgbse-g10-math-c5');
  assert.equal(run1[5].id, 'cgbse-g10-math-c6');
  assert.equal(run1[6].id, 'cgbse-g10-math-c7');
  assert.equal(run1[7].id, 'cgbse-g10-math-c8');
  assert.equal(run1[8].id, 'cgbse-g10-math-c9');
  assert.equal(run1[9].id, 'cgbse-g10-math-c10');
  assert.equal(run1[10].id, 'cgbse-g10-math-c11');
  assert.equal(run1[11].id, 'cgbse-g10-math-c12');
  assert.equal(run1[12].id, 'cgbse-g10-math-c13');
  assert.equal(run1[13].id, 'cgbse-g10-math-c14');
  assert.equal(run1[14].id, 'cgbse-g10-math-c15');
  assert.equal(run1[15].id, 'cgbse-g10-math-c16');
  assert.equal(run1.length, 16);
  assert.equal(
    buildStableChapterId('cgbse-g10-math', 'Data Analysis'),
    'cgbse-g10-math-c16'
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

test('All 10 verified Exercise 4 questions evaluate accurately via evaluateExerciseQuestion', () => {
  assert.equal(VERIFIED_EXERCISE_4_QUESTIONS.length, 10);

  const byLabel = (label: string) =>
    VERIFIED_EXERCISE_4_QUESTIONS.find((q) => q.shortLabel === label)!;

  for (const q of VERIFIED_EXERCISE_4_QUESTIONS) {
    if (q.questionType === 'expression') {
      assert.equal(q.matchMode, 'factor-list');
      assert.equal(q.answerPlaceholder, 'Enter both factors');
      assert.equal(q.inputHint, 'e.g. product or comma-separated factors');
      assert.equal(
        evaluateExerciseQuestion(q, { questionType: 'expression', answer: q.expectedAnswer }).isCorrect,
        true
      );
    } else if (q.questionType === 'mcq') {
      assert.equal(
        evaluateExerciseQuestion(q, { questionType: 'mcq', selectedOptionId: 'opt-a' }).isCorrect,
        true
      );
      for (const wrongId of ['opt-b', 'opt-c', 'opt-d']) {
        assert.equal(
          evaluateExerciseQuestion(q, { questionType: 'mcq', selectedOptionId: wrongId }).isCorrect,
          false
        );
      }
    } else if (q.questionType === 'dual-input') {
      // Do not spoil a, b, c before submitting
      assert.equal(q.givenItems.length, 1);
      assert.equal(q.fieldA.placeholder, 'Enter sum');
      assert.equal(q.fieldB.placeholder, 'Enter product');
      assert.deepEqual(
        evaluateExerciseQuestion(q, {
          questionType: 'dual-input',
          valueA: q.fieldA.expected,
          valueB: q.fieldB.expected,
        }),
        { isCorrect: true, fieldACorrect: true, fieldBCorrect: true }
      );
    }
  }

  // Q1(i), (ii), (iv), (v): product, reversed, comma, and "and" forms; reject wrong signs
  assert.equal(evaluateExerciseQuestion(byLabel('1(i)'), { questionType: 'expression', answer: '(x - 4)(x - 3)' }).isCorrect, true);
  assert.equal(evaluateExerciseQuestion(byLabel('1(i)'), { questionType: 'expression', answer: 'x - 3, x - 4' }).isCorrect, true);
  assert.equal(evaluateExerciseQuestion(byLabel('1(i)'), { questionType: 'expression', answer: 'x - 3 and x - 4' }).isCorrect, true);
  assert.equal(evaluateExerciseQuestion(byLabel('1(i)'), { questionType: 'expression', answer: '(x + 3)(x + 4)' }).isCorrect, false);

  assert.equal(evaluateExerciseQuestion(byLabel('1(ii)'), { questionType: 'expression', answer: 'x + 3, x + 2' }).isCorrect, true);
  assert.equal(evaluateExerciseQuestion(byLabel('1(ii)'), { questionType: 'expression', answer: 'x + 2 and x + 3' }).isCorrect, true);
  assert.equal(evaluateExerciseQuestion(byLabel('1(ii)'), { questionType: 'expression', answer: '(x - 2)(x - 3)' }).isCorrect, false);

  assert.equal(evaluateExerciseQuestion(byLabel('1(iv)'), { questionType: 'expression', answer: 'x - 17, x - 15' }).isCorrect, true);
  assert.equal(evaluateExerciseQuestion(byLabel('1(iv)'), { questionType: 'expression', answer: 'x - 15 and x - 17' }).isCorrect, true);
  assert.equal(evaluateExerciseQuestion(byLabel('1(iv)'), { questionType: 'expression', answer: '(x + 15)(x + 17)' }).isCorrect, false);

  assert.equal(evaluateExerciseQuestion(byLabel('1(v)'), { questionType: 'expression', answer: 'x - 12, x + 18' }).isCorrect, true);
  assert.equal(evaluateExerciseQuestion(byLabel('1(v)'), { questionType: 'expression', answer: 'x + 18 and x - 12' }).isCorrect, true);
  assert.equal(evaluateExerciseQuestion(byLabel('1(v)'), { questionType: 'expression', answer: '(x - 18)(x + 12)' }).isCorrect, false);

  // Q2 unnormalized fractions and partial-correct feedback
  assert.deepEqual(
    evaluateExerciseQuestion(byLabel('2(i)'), { questionType: 'dual-input', valueA: '-10/1', valueB: '24/1' }),
    { isCorrect: true, fieldACorrect: true, fieldBCorrect: true }
  );
  assert.deepEqual(
    evaluateExerciseQuestion(byLabel('2(ii)'), { questionType: 'dual-input', valueA: '7/2', valueB: '9/-2' }),
    { isCorrect: true, fieldACorrect: true, fieldBCorrect: true }
  );
  assert.deepEqual(
    evaluateExerciseQuestion(byLabel('2(iii)'), { questionType: 'dual-input', valueA: '-11/1', valueB: '30/1' }),
    { isCorrect: true, fieldACorrect: true, fieldBCorrect: true }
  );
  assert.deepEqual(
    evaluateExerciseQuestion(byLabel('2(iv)'), { questionType: 'dual-input', valueA: '-3/-5', valueB: '4/-5' }),
    { isCorrect: true, fieldACorrect: true, fieldBCorrect: true }
  );
  assert.deepEqual(
    evaluateExerciseQuestion(byLabel('2(v)'), { questionType: 'dual-input', valueA: '-1/1', valueB: '-12/1' }),
    { isCorrect: true, fieldACorrect: true, fieldBCorrect: true }
  );
  assert.deepEqual(
    evaluateExerciseQuestion(byLabel('2(iv)'), { questionType: 'dual-input', valueA: '3/5', valueB: '4/5' }),
    { isCorrect: false, fieldACorrect: true, fieldBCorrect: false }
  );
  assert.deepEqual(
    evaluateExerciseQuestion(byLabel('2(i)'), { questionType: 'dual-input', valueA: '10', valueB: '24' }),
    { isCorrect: false, fieldACorrect: false, fieldBCorrect: true }
  );
});

test('All 9 verified Chapter 2 Exercise 1 (Linear Equations) questions evaluate accurately', () => {
  assert.equal(VERIFIED_LINEAR_EQ_EX1_QUESTIONS.length, 9);

  const byLabel = (label: string) =>
    VERIFIED_LINEAR_EQ_EX1_QUESTIONS.find((q) => q.shortLabel === label)!;

  for (const q of VERIFIED_LINEAR_EQ_EX1_QUESTIONS) {
    if (q.questionType === 'dual-input') {
      assert.deepEqual(
        evaluateExerciseQuestion(q, {
          questionType: 'dual-input',
          valueA: q.fieldA.expected,
          valueB: q.fieldB.expected,
        }),
        { isCorrect: true, fieldACorrect: true, fieldBCorrect: true },
        `Expected Ch. 2 Ex. 1 Q${q.shortLabel} to validate`
      );
    } else if (q.questionType === 'mcq') {
      assert.equal(
        evaluateExerciseQuestion(q, { questionType: 'mcq', selectedOptionId: q.correctOptionId }).isCorrect,
        true,
        `Expected Ch. 2 Ex. 1 Q${q.shortLabel} correct option to validate`
      );
      for (const wrongId of ['opt-b', 'opt-c', 'opt-d']) {
        assert.equal(
          evaluateExerciseQuestion(q, { questionType: 'mcq', selectedOptionId: wrongId }).isCorrect,
          false,
          `Expected Ch. 2 Ex. 1 Q${q.shortLabel} option ${wrongId} to be rejected`
        );
      }
    }
  }

  // Equation rearrangement & partial-correct checks
  assert.deepEqual(
    evaluateExerciseQuestion(byLabel('1(i)'), {
      questionType: 'dual-input',
      valueA: '6y + 3x = 3,900',
      valueB: 'x + 2y - 1300 = 0',
    }),
    { isCorrect: true, fieldACorrect: true, fieldBCorrect: true }
  );
  assert.deepEqual(
    evaluateExerciseQuestion(byLabel('1(ii)'), {
      questionType: 'dual-input',
      valueA: 'y + x = 16',
      valueB: 'x + y = 8',
    }),
    { isCorrect: false, fieldACorrect: true, fieldBCorrect: false }
  );
  assert.deepEqual(
    evaluateExerciseQuestion(byLabel('1(v)'), {
      questionType: 'dual-input',
      valueA: 'x + y = 90',
      valueB: '2x - y = 0',
    }),
    { isCorrect: true, fieldACorrect: true, fieldBCorrect: true }
  );

  // Graph questions carry coordinate graphData and evaluate numeric intersections
  assert.ok(byLabel('2(a)').graphData);
  assert.ok(byLabel('2(b)').graphData);
  assert.ok(byLabel('2(c)').graphData);
  assert.ok(byLabel('2(d)').graphData);
  assert.deepEqual(
    evaluateExerciseQuestion(byLabel('2(a)'), { questionType: 'dual-input', valueA: '2', valueB: '3' }),
    { isCorrect: true, fieldACorrect: true, fieldBCorrect: true }
  );
  assert.deepEqual(
    evaluateExerciseQuestion(byLabel('2(d)'), { questionType: 'dual-input', valueA: '-1', valueB: '2' }),
    { isCorrect: true, fieldACorrect: true, fieldBCorrect: true }
  );
});

test('All 28 verified Chapter 2 Exercise 2 questions evaluate accurately', () => {
  assert.equal(VERIFIED_LINEAR_EQ_EX2_QUESTIONS.length, 28);

  const byLabel = (label: string) =>
    VERIFIED_LINEAR_EQ_EX2_QUESTIONS.find((q) => q.shortLabel === label)!;

  for (const q of VERIFIED_LINEAR_EQ_EX2_QUESTIONS) {
    if (q.questionType === 'mcq') {
      assert.equal(
        evaluateExerciseQuestion(q, { questionType: 'mcq', selectedOptionId: q.correctOptionId })
          .isCorrect,
        true,
        `Expected Ch. 2 Ex. 2 Q${q.shortLabel} correct option to validate`
      );
      for (const optId of ['opt-a', 'opt-b', 'opt-c', 'opt-d']) {
        if (optId === q.correctOptionId) continue;
        assert.equal(
          evaluateExerciseQuestion(q, { questionType: 'mcq', selectedOptionId: optId }).isCorrect,
          false,
          `Expected Ch. 2 Ex. 2 Q${q.shortLabel} wrong option ${optId} to be rejected`
        );
      }
    } else if (q.questionType === 'expression') {
      assert.deepEqual(
        evaluateExerciseQuestion(q, { questionType: 'expression', answer: q.expectedAnswer }),
        { isCorrect: true, answerCorrect: true },
        `Expected Ch. 2 Ex. 2 Q${q.shortLabel} to validate`
      );
    } else if (q.questionType === 'dual-input') {
      assert.deepEqual(
        evaluateExerciseQuestion(q, {
          questionType: 'dual-input',
          valueA: q.fieldA.expected,
          valueB: q.fieldB.expected,
        }),
        { isCorrect: true, fieldACorrect: true, fieldBCorrect: true },
        `Expected Ch. 2 Ex. 2 Q${q.shortLabel} to validate`
      );
    }
  }

  // Decimal/fraction equivalence on Q4(iii): x = 1.1 (11/10), y = 0.2 (1/5, 2/10)
  assert.deepEqual(
    evaluateExerciseQuestion(byLabel('4(iii)'), {
      questionType: 'dual-input',
      valueA: '11/10',
      valueB: '1/5',
    }),
    { isCorrect: true, fieldACorrect: true, fieldBCorrect: true }
  );
  assert.deepEqual(
    evaluateExerciseQuestion(byLabel('4(iii)'), {
      questionType: 'dual-input',
      valueA: '1.10',
      valueB: '2/10',
    }),
    { isCorrect: true, fieldACorrect: true, fieldBCorrect: true }
  );
  assert.deepEqual(
    evaluateExerciseQuestion(byLabel('4(iii)'), {
      questionType: 'dual-input',
      valueA: '11/10',
      valueB: '2/5',
    }),
    { isCorrect: false, fieldACorrect: true, fieldBCorrect: false }
  );
  assert.deepEqual(
    evaluateExerciseQuestion(byLabel('4(iv)'), {
      questionType: 'dual-input',
      valueA: '0',
      valueB: '0',
    }),
    { isCorrect: true, fieldACorrect: true, fieldBCorrect: true }
  );

  // Q5 decimal/fraction/currency equivalence: 43.8 == 43.80 == 219/5
  assert.deepEqual(
    evaluateExerciseQuestion(byLabel('5'), { questionType: 'expression', answer: '43.80' }),
    { isCorrect: true, answerCorrect: true }
  );
  assert.deepEqual(
    evaluateExerciseQuestion(byLabel('5'), { questionType: 'expression', answer: '219/5' }),
    { isCorrect: true, answerCorrect: true }
  );
  assert.deepEqual(
    evaluateExerciseQuestion(byLabel('5'), { questionType: 'expression', answer: '₹43.80' }),
    { isCorrect: true, answerCorrect: true }
  );
  assert.deepEqual(
    evaluateExerciseQuestion(byLabel('5'), { questionType: 'expression', answer: '43.5' }),
    { isCorrect: false, answerCorrect: false }
  );

  // Partial-credit feedback checks on Q6-Q14 word problems
  assert.deepEqual(
    evaluateExerciseQuestion(byLabel('7'), { questionType: 'dual-input', valueA: '69', valueB: '26' }),
    { isCorrect: false, fieldACorrect: true, fieldBCorrect: false }
  );
  assert.deepEqual(
    evaluateExerciseQuestion(byLabel('11'), {
      questionType: 'dual-input',
      valueA: '50 years',
      valueB: '20 years',
    }),
    { isCorrect: true, fieldACorrect: true, fieldBCorrect: true }
  );
  assert.deepEqual(
    evaluateExerciseQuestion(byLabel('12'), {
      questionType: 'dual-input',
      valueA: '40',
      valueB: '35',
    }),
    { isCorrect: false, fieldACorrect: true, fieldBCorrect: false }
  );
  assert.deepEqual(
    evaluateExerciseQuestion(byLabel('14'), {
      questionType: 'dual-input',
      valueA: '40 units',
      valueB: '30 units',
    }),
    { isCorrect: true, fieldACorrect: true, fieldBCorrect: true }
  );
});

test('All 16 verified Chapter 2 Exercise 3 questions evaluate accurately', () => {
  assert.equal(VERIFIED_LINEAR_EQ_EX3_QUESTIONS.length, 16);

  const byLabel = (label: string) =>
    VERIFIED_LINEAR_EQ_EX3_QUESTIONS.find((q) => q.shortLabel === label)!;

  for (const q of VERIFIED_LINEAR_EQ_EX3_QUESTIONS) {
    if (q.questionType === 'mcq') {
      assert.equal(
        evaluateExerciseQuestion(q, { questionType: 'mcq', selectedOptionId: q.correctOptionId })
          .isCorrect,
        true,
        `Expected Ch. 2 Ex. 3 Q${q.shortLabel} correct option to validate`
      );
      for (const optId of ['opt-a', 'opt-b', 'opt-c', 'opt-d']) {
        if (optId === q.correctOptionId) continue;
        assert.equal(
          evaluateExerciseQuestion(q, { questionType: 'mcq', selectedOptionId: optId }).isCorrect,
          false,
          `Expected Ch. 2 Ex. 3 Q${q.shortLabel} wrong option ${optId} to be rejected`
        );
      }
    } else if (q.questionType === 'expression') {
      assert.deepEqual(
        evaluateExerciseQuestion(q, { questionType: 'expression', answer: q.expectedAnswer }),
        { isCorrect: true, answerCorrect: true },
        `Expected Ch. 2 Ex. 3 Q${q.shortLabel} to validate`
      );
    } else if (q.questionType === 'dual-input') {
      assert.deepEqual(
        evaluateExerciseQuestion(q, {
          questionType: 'dual-input',
          valueA: q.fieldA.expected,
          valueB: q.fieldB.expected,
        }),
        { isCorrect: true, fieldACorrect: true, fieldBCorrect: true },
        `Expected Ch. 2 Ex. 3 Q${q.shortLabel} to validate`
      );
    }
  }

  // Q2 equivalent ratios: 1/3 == 2/6 == -3/-9 == 5/15
  for (const equiv of ['2/6', '-3/-9', '5/15']) {
    assert.deepEqual(
      evaluateExerciseQuestion(byLabel('2'), { questionType: 'expression', answer: equiv }),
      { isCorrect: true, answerCorrect: true }
    );
  }

  // Q3(ii) accepts -6 and strictly rejects +6
  assert.deepEqual(
    evaluateExerciseQuestion(byLabel('3(ii)'), { questionType: 'expression', answer: '-6' }),
    { isCorrect: true, answerCorrect: true }
  );
  assert.deepEqual(
    evaluateExerciseQuestion(byLabel('3(ii)'), { questionType: 'expression', answer: '6' }),
    { isCorrect: false, answerCorrect: false }
  );

  // Q5(ii) accepts -10/3 and 10/-3
  assert.deepEqual(
    evaluateExerciseQuestion(byLabel('5(ii)'), { questionType: 'expression', answer: '-10/3' }),
    { isCorrect: true, answerCorrect: true }
  );
  assert.deepEqual(
    evaluateExerciseQuestion(byLabel('5(ii)'), { questionType: 'expression', answer: '10/-3' }),
    { isCorrect: true, answerCorrect: true }
  );

  // Q1 and Q8 dual-input partial-credit checks
  assert.deepEqual(
    evaluateExerciseQuestion(byLabel('1'), {
      questionType: 'dual-input',
      valueA: '3/5',
      valueB: '3/5',
    }),
    { isCorrect: false, fieldACorrect: true, fieldBCorrect: false }
  );
  assert.deepEqual(
    evaluateExerciseQuestion(byLabel('8'), {
      questionType: 'dual-input',
      valueA: '1',
      valueB: '3',
    }),
    { isCorrect: false, fieldACorrect: true, fieldBCorrect: false }
  );
});

test('All 10 verified Chapter 3 Exercise 1 (Identifying Quadratic Equations) questions evaluate accurately', () => {
  assert.equal(VERIFIED_QUADRATIC_EQ_EX1_QUESTIONS.length, 10);

  const expectedByLabel: Record<string, 'opt-a' | 'opt-b'> = {
    '1(i)': 'opt-a',
    '1(ii)': 'opt-b',
    '1(iii)': 'opt-a',
    '1(iv)': 'opt-b',
    '1(v)': 'opt-a',
    '1(vi)': 'opt-a',
    '1(vii)': 'opt-a',
    '1(viii)': 'opt-b',
    '1(ix)': 'opt-b',
    '1(x)': 'opt-a',
  };

  for (const [label, expectedOpt] of Object.entries(expectedByLabel)) {
    const q = VERIFIED_QUADRATIC_EQ_EX1_QUESTIONS.find((item) => item.shortLabel === label);
    assert.ok(q, `Expected Ch. 3 Ex. 1 question ${label} to exist`);
    assert.equal(q.questionType, 'mcq');
    assert.equal(q.options.length, 2);
    assert.equal(q.correctOptionId, expectedOpt);

    const wrongOpt = expectedOpt === 'opt-a' ? 'opt-b' : 'opt-a';
    assert.equal(
      evaluateExerciseQuestion(q, { questionType: 'mcq', selectedOptionId: expectedOpt })
        .isCorrect,
      true,
      `Expected Ch. 3 Ex. 1 ${label} to accept ${expectedOpt}`
    );
    assert.equal(
      evaluateExerciseQuestion(q, { questionType: 'mcq', selectedOptionId: wrongOpt }).isCorrect,
      false,
      `Expected Ch. 3 Ex. 1 ${label} to reject ${wrongOpt}`
    );
  }
});

test('All 21 verified Chapter 3 Exercise 2 (Roots & Factorisation) questions evaluate accurately', () => {
  assert.equal(VERIFIED_QUADRATIC_EQ_EX2_QUESTIONS.length, 21);

  const byLabel = (label: string) =>
    VERIFIED_QUADRATIC_EQ_EX2_QUESTIONS.find((q) => q.shortLabel === label)!;

  for (const q of VERIFIED_QUADRATIC_EQ_EX2_QUESTIONS) {
    if (q.questionType === 'mcq') {
      assert.equal(
        evaluateExerciseQuestion(q, { questionType: 'mcq', selectedOptionId: q.correctOptionId })
          .isCorrect,
        true,
        `Expected Ch. 3 Ex. 2 Q${q.shortLabel} correct option to validate`
      );
      for (const opt of q.options) {
        if (opt.id === q.correctOptionId) continue;
        assert.equal(
          evaluateExerciseQuestion(q, { questionType: 'mcq', selectedOptionId: opt.id }).isCorrect,
          false,
          `Expected Ch. 3 Ex. 2 Q${q.shortLabel} wrong option ${opt.id} to be rejected`
        );
      }
    } else if (q.questionType === 'dual-input') {
      assert.equal(q.unorderedPair, true, `Expected Ch. 3 Ex. 2 Q${q.shortLabel} to be unorderedPair`);
      // Direct order
      assert.deepEqual(
        evaluateExerciseQuestion(q, {
          questionType: 'dual-input',
          valueA: q.fieldA.expected,
          valueB: q.fieldB.expected,
        }),
        { isCorrect: true, fieldACorrect: true, fieldBCorrect: true },
        `Expected Ch. 3 Ex. 2 Q${q.shortLabel} direct order to validate`
      );
      // Reversed order
      assert.deepEqual(
        evaluateExerciseQuestion(q, {
          questionType: 'dual-input',
          valueA: q.fieldB.expected,
          valueB: q.fieldA.expected,
        }),
        { isCorrect: true, fieldACorrect: true, fieldBCorrect: true },
        `Expected Ch. 3 Ex. 2 Q${q.shortLabel} reversed order to validate`
      );
    }
  }

  // Explicit unorderedPair checks requested: Q2(i) accepts 2 & 4 and 4 & 2, rejects 4 & 4
  assert.deepEqual(
    evaluateExerciseQuestion(byLabel('2(i)'), {
      questionType: 'dual-input',
      valueA: '2',
      valueB: '4',
    }),
    { isCorrect: true, fieldACorrect: true, fieldBCorrect: true }
  );
  assert.deepEqual(
    evaluateExerciseQuestion(byLabel('2(i)'), {
      questionType: 'dual-input',
      valueA: '4',
      valueB: '2',
    }),
    { isCorrect: true, fieldACorrect: true, fieldBCorrect: true }
  );
  assert.deepEqual(
    evaluateExerciseQuestion(byLabel('2(i)'), {
      questionType: 'dual-input',
      valueA: '4',
      valueB: '4',
    }),
    { isCorrect: false, fieldACorrect: true, fieldBCorrect: false }
  );

  // Q4(x) accepts reversed fractions (-1/5 & 5) and equivalent unnormalized fraction (1/-5 & 5)
  assert.deepEqual(
    evaluateExerciseQuestion(byLabel('4(x)'), {
      questionType: 'dual-input',
      valueA: '-1/5',
      valueB: '5',
    }),
    { isCorrect: true, fieldACorrect: true, fieldBCorrect: true }
  );
  assert.deepEqual(
    evaluateExerciseQuestion(byLabel('4(x)'), {
      questionType: 'dual-input',
      valueA: '1/-5',
      valueB: '5',
    }),
    { isCorrect: true, fieldACorrect: true, fieldBCorrect: true }
  );

  // Q2(iii) repeated root accepts (7, 7) and gives partial credit for (7, 2)
  assert.deepEqual(
    evaluateExerciseQuestion(byLabel('2(iii)'), {
      questionType: 'dual-input',
      valueA: '7',
      valueB: '2',
    }),
    { isCorrect: false, fieldACorrect: true, fieldBCorrect: false }
  );
});

test('All 17 verified Chapter 3 Exercise 3 (Completing the Square & Word Problems) questions evaluate accurately', () => {
  assert.equal(VERIFIED_QUADRATIC_EQ_EX3_QUESTIONS.length, 17);

  const byLabel = (label: string) =>
    VERIFIED_QUADRATIC_EQ_EX3_QUESTIONS.find((q) => q.shortLabel === label)!;

  for (const q of VERIFIED_QUADRATIC_EQ_EX3_QUESTIONS) {
    if (q.questionType === 'mcq') {
      assert.equal(
        evaluateExerciseQuestion(q, { questionType: 'mcq', selectedOptionId: q.correctOptionId })
          .isCorrect,
        true,
        `Expected Ch. 3 Ex. 3 Q${q.shortLabel} correct option to validate`
      );
      for (const opt of q.options) {
        if (opt.id === q.correctOptionId) continue;
        assert.equal(
          evaluateExerciseQuestion(q, { questionType: 'mcq', selectedOptionId: opt.id }).isCorrect,
          false,
          `Expected Ch. 3 Ex. 3 Q${q.shortLabel} wrong option ${opt.id} to be rejected`
        );
      }
    } else if (q.questionType === 'expression') {
      assert.deepEqual(
        evaluateExerciseQuestion(q, { questionType: 'expression', answer: q.expectedAnswer }),
        { isCorrect: true, answerCorrect: true },
        `Expected Ch. 3 Ex. 3 Q${q.shortLabel} to validate`
      );
    } else if (q.questionType === 'dual-input') {
      assert.deepEqual(
        evaluateExerciseQuestion(q, {
          questionType: 'dual-input',
          valueA: q.fieldA.expected,
          valueB: q.fieldB.expected,
        }),
        { isCorrect: true, fieldACorrect: true, fieldBCorrect: true },
        `Expected Ch. 3 Ex. 3 Q${q.shortLabel} direct order to validate`
      );
      if (q.unorderedPair) {
        assert.deepEqual(
          evaluateExerciseQuestion(q, {
            questionType: 'dual-input',
            valueA: q.fieldB.expected,
            valueB: q.fieldA.expected,
          }),
          { isCorrect: true, fieldACorrect: true, fieldBCorrect: true },
          `Expected Ch. 3 Ex. 3 Q${q.shortLabel} reversed order to validate`
        );
      }
    }
  }

  // Ordered dual-input checks: Q6 (Base=15, Altitude=22) and Q9 (Father=36, Son=9) reject swapped values
  assert.deepEqual(
    evaluateExerciseQuestion(byLabel('6'), {
      questionType: 'dual-input',
      valueA: '22',
      valueB: '15',
    }),
    { isCorrect: false, fieldACorrect: false, fieldBCorrect: false }
  );
  assert.deepEqual(
    evaluateExerciseQuestion(byLabel('9'), {
      questionType: 'dual-input',
      valueA: '9',
      valueB: '36',
    }),
    { isCorrect: false, fieldACorrect: false, fieldBCorrect: false }
  );

  // Unit-suffix acceptance checks on Q8, Q10, Q11
  assert.deepEqual(
    evaluateExerciseQuestion(byLabel('8'), { questionType: 'expression', answer: '₹250' }),
    { isCorrect: true, answerCorrect: true }
  );
  assert.deepEqual(
    evaluateExerciseQuestion(byLabel('10'), { questionType: 'expression', answer: '13 years' }),
    { isCorrect: true, answerCorrect: true }
  );
  assert.deepEqual(
    evaluateExerciseQuestion(byLabel('11'), { questionType: 'expression', answer: '16' }),
    { isCorrect: true, answerCorrect: true }
  );
});

test('All 25 verified Chapter 3 Exercise 4 (Discriminant & Quadratic Formula) questions evaluate accurately', () => {
  assert.equal(VERIFIED_QUADRATIC_EQ_EX4_QUESTIONS.length, 25);

  const byLabel = (label: string) =>
    VERIFIED_QUADRATIC_EQ_EX4_QUESTIONS.find((q) => q.shortLabel === label)!;

  for (const q of VERIFIED_QUADRATIC_EQ_EX4_QUESTIONS) {
    if (q.questionType === 'mcq') {
      assert.equal(
        evaluateExerciseQuestion(q, { questionType: 'mcq', selectedOptionId: q.correctOptionId })
          .isCorrect,
        true,
        `Expected Ch. 3 Ex. 4 Q${q.shortLabel} correct option to validate`
      );
      for (const opt of q.options) {
        if (opt.id === q.correctOptionId) continue;
        assert.equal(
          evaluateExerciseQuestion(q, { questionType: 'mcq', selectedOptionId: opt.id }).isCorrect,
          false,
          `Expected Ch. 3 Ex. 4 Q${q.shortLabel} wrong option ${opt.id} to be rejected`
        );
      }
    } else if (q.questionType === 'expression') {
      assert.deepEqual(
        evaluateExerciseQuestion(q, { questionType: 'expression', answer: q.expectedAnswer }),
        { isCorrect: true, answerCorrect: true },
        `Expected Ch. 3 Ex. 4 Q${q.shortLabel} (${q.expectedAnswer}) to validate`
      );
    } else if (q.questionType === 'dual-input') {
      assert.equal(q.unorderedPair, true, `Expected Ch. 3 Ex. 4 Q${q.shortLabel} to be unorderedPair`);
      assert.deepEqual(
        evaluateExerciseQuestion(q, {
          questionType: 'dual-input',
          valueA: q.fieldA.expected,
          valueB: q.fieldB.expected,
        }),
        { isCorrect: true, fieldACorrect: true, fieldBCorrect: true },
        `Expected Ch. 3 Ex. 4 Q${q.shortLabel} direct order to validate`
      );
      assert.deepEqual(
        evaluateExerciseQuestion(q, {
          questionType: 'dual-input',
          valueA: q.fieldB.expected,
          valueB: q.fieldA.expected,
        }),
        { isCorrect: true, fieldACorrect: true, fieldBCorrect: true },
        `Expected Ch. 3 Ex. 4 Q${q.shortLabel} reversed order to validate`
      );
    }
  }

  // Q1(iii): exact discriminant is 32 (rejects 26)
  assert.deepEqual(
    evaluateExerciseQuestion(byLabel('1(iii)'), { questionType: 'expression', answer: '32' }),
    { isCorrect: true, answerCorrect: true }
  );
  assert.deepEqual(
    evaluateExerciseQuestion(byLabel('1(iii)'), { questionType: 'expression', answer: '26' }),
    { isCorrect: false, answerCorrect: false }
  );

  // Q1(v): equivalent forms of (p + q)^2
  for (const equiv of ['(p + q)^2', '(p + q)²', '(q + p)^2', 'p^2 + 2pq + q^2', 'p^2 + q^2 + 2pq']) {
    assert.deepEqual(
      evaluateExerciseQuestion(byLabel('1(v)'), { questionType: 'expression', answer: equiv }),
      { isCorrect: true, answerCorrect: true },
      `Expected Ch. 3 Ex. 4 Q1(v) to accept ${equiv}`
    );
  }

  // Q2(v): exact nature of roots is No real roots / imaginary (D = -88/45 < 0)
  assert.equal(
    evaluateExerciseQuestion(byLabel('2(v)'), { questionType: 'mcq', selectedOptionId: 'opt-a' })
      .isCorrect,
    true
  );
  assert.equal(
    evaluateExerciseQuestion(byLabel('2(v)'), { questionType: 'mcq', selectedOptionId: 'opt-c' })
      .isCorrect,
    false
  );

  // Q3(i): fraction 25/2 and decimal 12.5
  assert.deepEqual(
    evaluateExerciseQuestion(byLabel('3(i)'), { questionType: 'expression', answer: '25/2' }),
    { isCorrect: true, answerCorrect: true }
  );
  assert.deepEqual(
    evaluateExerciseQuestion(byLabel('3(i)'), { questionType: 'expression', answer: '12.5' }),
    { isCorrect: true, answerCorrect: true }
  );
});

test('All 19 verified Chapter 3 Exercise 5 (Sum, Product & Forming Equations) questions evaluate accurately', () => {
  assert.equal(VERIFIED_QUADRATIC_EQ_EX5_QUESTIONS.length, 19);

  const byLabel = (label: string) =>
    VERIFIED_QUADRATIC_EQ_EX5_QUESTIONS.find((q) => q.shortLabel === label)!;

  for (const q of VERIFIED_QUADRATIC_EQ_EX5_QUESTIONS) {
    if (q.questionType === 'mcq') {
      assert.equal(
        evaluateExerciseQuestion(q, { questionType: 'mcq', selectedOptionId: q.correctOptionId })
          .isCorrect,
        true,
        `Expected Ch. 3 Ex. 5 Q${q.shortLabel} correct option to validate`
      );
      for (const opt of q.options) {
        if (opt.id === q.correctOptionId) continue;
        assert.equal(
          evaluateExerciseQuestion(q, { questionType: 'mcq', selectedOptionId: opt.id }).isCorrect,
          false,
          `Expected Ch. 3 Ex. 5 Q${q.shortLabel} wrong option ${opt.id} to be rejected`
        );
      }
    } else if (q.questionType === 'expression') {
      assert.equal(q.matchMode, 'equation', `Expected Ch. 3 Ex. 5 Q${q.shortLabel} to use equation matchMode`);
      assert.deepEqual(
        evaluateExerciseQuestion(q, { questionType: 'expression', answer: q.expectedAnswer }),
        { isCorrect: true, answerCorrect: true },
        `Expected Ch. 3 Ex. 5 Q${q.shortLabel} (${q.expectedAnswer}) to validate`
      );
    } else if (q.questionType === 'dual-input') {
      assert.deepEqual(
        evaluateExerciseQuestion(q, {
          questionType: 'dual-input',
          valueA: q.fieldA.expected,
          valueB: q.fieldB.expected,
        }),
        { isCorrect: true, fieldACorrect: true, fieldBCorrect: true },
        `Expected Ch. 3 Ex. 5 Q${q.shortLabel} to validate`
      );
    }
  }

  // Equation equivalence checks on Q1(i): superscript, rearranged, negated, rejects missing '= 0'
  for (const equiv of ['x² + 4x - 12 = 0', '4x + x^2 = 12', '-x^2 - 4x + 12 = 0']) {
    assert.deepEqual(
      evaluateExerciseQuestion(byLabel('1(i)'), { questionType: 'expression', answer: equiv }),
      { isCorrect: true, answerCorrect: true },
      `Expected Ch. 3 Ex. 5 Q1(i) to accept ${equiv}`
    );
  }
  assert.deepEqual(
    evaluateExerciseQuestion(byLabel('1(i)'), {
      questionType: 'expression',
      answer: 'x^2 + 4x - 12',
    }),
    { isCorrect: false, answerCorrect: false }
  );

  // Q2(ii): exact equation is x^2 + 16x + 55 = 0 since (-5)*(-11) = +55 (rejects -55)
  assert.deepEqual(
    evaluateExerciseQuestion(byLabel('2(ii)'), {
      questionType: 'expression',
      answer: 'x² + 16x + 55 = 0',
    }),
    { isCorrect: true, answerCorrect: true }
  );
  assert.deepEqual(
    evaluateExerciseQuestion(byLabel('2(ii)'), {
      questionType: 'expression',
      answer: 'x^2 + 16x - 55 = 0',
    }),
    { isCorrect: false, answerCorrect: false }
  );

  // Q3(i) ordered dual-input: rejects swapped sum and product
  assert.deepEqual(
    evaluateExerciseQuestion(byLabel('3(i)'), {
      questionType: 'dual-input',
      valueA: '1/3',
      valueB: '-7/3',
    }),
    { isCorrect: false, fieldACorrect: false, fieldBCorrect: false }
  );

  // Q3(ii) accepts fraction equivalent 2/2 for sum
  assert.deepEqual(
    evaluateExerciseQuestion(byLabel('3(ii)'), {
      questionType: 'dual-input',
      valueA: '2/2',
      valueB: '3/2',
    }),
    { isCorrect: true, fieldACorrect: true, fieldBCorrect: true }
  );
});

test('All 26 verified Chapter 4 Exercise 1 items (Q1-Q22) evaluate accurately in exact stepper order', () => {
  assert.equal(VERIFIED_ARITHMETIC_PROG_EX1_QUESTIONS.length, 26);

  assert.deepEqual(
    VERIFIED_ARITHMETIC_PROG_EX1_QUESTIONS.map((q) => q.shortLabel),
    [
      '1(i)', '1(ii)', '1(iii)', '1(iv)', '1(v)',
      '2', '3', '4', '5', '6', '7',
      '8', '9', '10', '11', '12', '13', '14', '15', '16', '17', '18', '19', '20', '21', '22',
    ]
  );

  assert.ok(
    VERIFIED_ARITHMETIC_PROG_EX1_QUESTIONS.every((q) => q.exerciseId === 'cgbse-g10-math-c4-ex1')
  );

  const byLabel = (label: string) =>
    VERIFIED_ARITHMETIC_PROG_EX1_QUESTIONS.find((q) => q.shortLabel === label)!;

  for (const q of VERIFIED_ARITHMETIC_PROG_EX1_QUESTIONS) {
    if (q.questionType === 'mcq') {
      assert.equal(
        evaluateExerciseQuestion(q, { questionType: 'mcq', selectedOptionId: q.correctOptionId })
          .isCorrect,
        true,
        `Expected Ch. 4 Ex. 1 Q${q.shortLabel} correct option to validate`
      );
      for (const opt of q.options) {
        if (opt.id === q.correctOptionId) continue;
        assert.equal(
          evaluateExerciseQuestion(q, { questionType: 'mcq', selectedOptionId: opt.id }).isCorrect,
          false,
          `Expected Ch. 4 Ex. 1 Q${q.shortLabel} wrong option ${opt.id} to be rejected`
        );
      }
    } else if (q.questionType === 'expression') {
      assert.deepEqual(
        evaluateExerciseQuestion(q, { questionType: 'expression', answer: q.expectedAnswer }),
        { isCorrect: true, answerCorrect: true },
        `Expected Ch. 4 Ex. 1 Q${q.shortLabel} (${q.expectedAnswer}) to validate`
      );
    } else if (q.questionType === 'dual-input') {
      assert.deepEqual(
        evaluateExerciseQuestion(q, {
          questionType: 'dual-input',
          valueA: q.fieldA.expected,
          valueB: q.fieldB.expected,
        }),
        { isCorrect: true, fieldACorrect: true, fieldBCorrect: true },
        `Expected Ch. 4 Ex. 1 Q${q.shortLabel} to validate`
      );
    }
  }

  // Q2: mathematically exact answer is (b) and (d); sequence (e) has non-constant differences (2½, 2, 2½)
  assert.equal(
    evaluateExerciseQuestion(byLabel('2'), { questionType: 'mcq', selectedOptionId: 'opt-a' })
      .isCorrect,
    true
  );
  assert.equal(
    evaluateExerciseQuestion(byLabel('2'), { questionType: 'mcq', selectedOptionId: 'opt-b' })
      .isCorrect,
    false
  );

  // Q5: equivalent algebraic forms for nth term of 1/9, 4/9, 7/9, ...
  for (const equiv of ['(3n - 2)/9', '(-2 + 3n)/9', 'n/3 - 2/9', '3n/9 - 2/9']) {
    assert.deepEqual(
      evaluateExerciseQuestion(byLabel('5'), { questionType: 'expression', answer: equiv }),
      { isCorrect: true, answerCorrect: true },
      `Expected Ch. 4 Ex. 1 Q5 to accept ${equiv}`
    );
  }

  // Q6: commutative term order for 1000 - 50m
  assert.deepEqual(
    evaluateExerciseQuestion(byLabel('6'), {
      questionType: 'expression',
      answer: '-50m + 1000',
    }),
    { isCorrect: true, answerCorrect: true }
  );

  // Q9: constant difference between two APs with same d is 99 (strictly rejects 999)
  assert.deepEqual(
    evaluateExerciseQuestion(byLabel('9'), { questionType: 'expression', answer: '99' }),
    { isCorrect: true, answerCorrect: true }
  );
  assert.deepEqual(
    evaluateExerciseQuestion(byLabel('9'), { questionType: 'expression', answer: '999' }),
    { isCorrect: false, answerCorrect: false }
  );

  // Q12: dual-input accepts 'yes'/'Yes' and 27, rejects 'no' with 27
  assert.deepEqual(
    evaluateExerciseQuestion(byLabel('12'), {
      questionType: 'dual-input',
      valueA: 'yes',
      valueB: '27',
    }),
    { isCorrect: true, fieldACorrect: true, fieldBCorrect: true }
  );
  assert.deepEqual(
    evaluateExerciseQuestion(byLabel('12'), {
      questionType: 'dual-input',
      valueA: 'Yes',
      valueB: '27',
    }),
    { isCorrect: true, fieldACorrect: true, fieldBCorrect: true }
  );
  assert.deepEqual(
    evaluateExerciseQuestion(byLabel('12'), {
      questionType: 'dual-input',
      valueA: 'no',
      valueB: '27',
    }),
    { isCorrect: false, fieldACorrect: false, fieldBCorrect: true }
  );

  // Q14: commutative algebraic form for 2m + 1
  assert.deepEqual(
    evaluateExerciseQuestion(byLabel('14'), { questionType: 'expression', answer: '2m + 1' }),
    { isCorrect: true, answerCorrect: true }
  );
  assert.deepEqual(
    evaluateExerciseQuestion(byLabel('14'), { questionType: 'expression', answer: '1 + 2m' }),
    { isCorrect: true, answerCorrect: true }
  );
});

test('All 8 verified Chapter 4 Exercise 2 (Arithmetic Mean) questions evaluate accurately', () => {
  assert.equal(VERIFIED_ARITHMETIC_PROG_EX2_QUESTIONS.length, 8);
  assert.deepEqual(
    VERIFIED_ARITHMETIC_PROG_EX2_QUESTIONS.map((q) => q.shortLabel),
    ['1', '2', '3', '4', '5', '6', '7', '8']
  );

  const byLabel = (label: string) =>
    VERIFIED_ARITHMETIC_PROG_EX2_QUESTIONS.find((q) => q.shortLabel === label)!;

  for (const q of VERIFIED_ARITHMETIC_PROG_EX2_QUESTIONS) {
    if (q.questionType === 'mcq') {
      assert.equal(
        evaluateExerciseQuestion(q, { questionType: 'mcq', selectedOptionId: q.correctOptionId })
          .isCorrect,
        true,
        `Expected Ch. 4 Ex. 2 Q${q.shortLabel} correct option to validate`
      );
      for (const opt of q.options) {
        if (opt.id === q.correctOptionId) continue;
        assert.equal(
          evaluateExerciseQuestion(q, { questionType: 'mcq', selectedOptionId: opt.id }).isCorrect,
          false,
          `Expected Ch. 4 Ex. 2 Q${q.shortLabel} wrong option ${opt.id} to be rejected`
        );
      }
    } else if (q.questionType === 'expression') {
      assert.deepEqual(
        evaluateExerciseQuestion(q, { questionType: 'expression', answer: q.expectedAnswer }),
        { isCorrect: true, answerCorrect: true },
        `Expected Ch. 4 Ex. 2 Q${q.shortLabel} (${q.expectedAnswer}) to validate`
      );
    } else if (q.questionType === 'dual-input') {
      assert.deepEqual(
        evaluateExerciseQuestion(q, {
          questionType: 'dual-input',
          valueA: q.fieldA.expected,
          valueB: q.fieldB.expected,
        }),
        { isCorrect: true, fieldACorrect: true, fieldBCorrect: true },
        `Expected Ch. 4 Ex. 2 Q${q.shortLabel} to validate`
      );
    }
  }

  // Q3: unordered pair (9, 5) accepts both orders and rejects (9, 9)
  assert.deepEqual(
    evaluateExerciseQuestion(byLabel('3'), {
      questionType: 'dual-input',
      valueA: '9',
      valueB: '5',
    }),
    { isCorrect: true, fieldACorrect: true, fieldBCorrect: true }
  );
  assert.deepEqual(
    evaluateExerciseQuestion(byLabel('3'), {
      questionType: 'dual-input',
      valueA: '5',
      valueB: '9',
    }),
    { isCorrect: true, fieldACorrect: true, fieldBCorrect: true }
  );
  assert.deepEqual(
    evaluateExerciseQuestion(byLabel('3'), {
      questionType: 'dual-input',
      valueA: '9',
      valueB: '9',
    }),
    { isCorrect: false, fieldACorrect: true, fieldBCorrect: false }
  );

  // Q8: exact algebraic root of A₅ : A_{n-1} = 5 : 4 with d = 42/(n + 1) is 149/31 (non-integer)
  assert.deepEqual(
    evaluateExerciseQuestion(byLabel('8'), { questionType: 'expression', answer: '149 / 31' }),
    { isCorrect: true, answerCorrect: true }
  );
  assert.deepEqual(
    evaluateExerciseQuestion(byLabel('8'), { questionType: 'expression', answer: '5' }),
    { isCorrect: false, answerCorrect: false }
  );
});

test('All 25 verified Chapter 4 Exercise 3 (Sum of n Terms & Word Problems) items evaluate accurately', () => {
  assert.equal(VERIFIED_ARITHMETIC_PROG_EX3_QUESTIONS.length, 25);
  assert.deepEqual(
    VERIFIED_ARITHMETIC_PROG_EX3_QUESTIONS.map((q) => q.shortLabel),
    [
      '1(i)', '1(ii)', '1(iii)', '1(iv)', '1(v)', '1(vi)',
      '2', '3', '4', '5', '6', '7', '8', '9', '10',
      '11', '12', '13', '14', '15', '16', '17', '18', '19', '20',
    ]
  );

  assert.ok(
    VERIFIED_ARITHMETIC_PROG_EX3_QUESTIONS.every((q) => q.exerciseId === 'cgbse-g10-math-c4-ex3')
  );

  const byLabel = (label: string) =>
    VERIFIED_ARITHMETIC_PROG_EX3_QUESTIONS.find((q) => q.shortLabel === label)!;

  for (const q of VERIFIED_ARITHMETIC_PROG_EX3_QUESTIONS) {
    if (q.questionType === 'mcq') {
      assert.equal(
        evaluateExerciseQuestion(q, { questionType: 'mcq', selectedOptionId: q.correctOptionId })
          .isCorrect,
        true,
        `Expected Ch. 4 Ex. 3 Q${q.shortLabel} correct option to validate`
      );
      for (const opt of q.options) {
        if (opt.id === q.correctOptionId) continue;
        assert.equal(
          evaluateExerciseQuestion(q, { questionType: 'mcq', selectedOptionId: opt.id }).isCorrect,
          false,
          `Expected Ch. 4 Ex. 3 Q${q.shortLabel} wrong option ${opt.id} to be rejected`
        );
      }
    } else if (q.questionType === 'expression') {
      assert.deepEqual(
        evaluateExerciseQuestion(q, { questionType: 'expression', answer: q.expectedAnswer }),
        { isCorrect: true, answerCorrect: true },
        `Expected Ch. 4 Ex. 3 Q${q.shortLabel} (${q.expectedAnswer}) to validate`
      );
    } else if (q.questionType === 'dual-input') {
      assert.equal(
        q.unorderedPair,
        undefined,
        `Expected Ch. 4 Ex. 3 Q${q.shortLabel} to be ordered dual-input`
      );
      assert.deepEqual(
        evaluateExerciseQuestion(q, {
          questionType: 'dual-input',
          valueA: q.fieldA.expected,
          valueB: q.fieldB.expected,
        }),
        { isCorrect: true, fieldACorrect: true, fieldBCorrect: true },
        `Expected Ch. 4 Ex. 3 Q${q.shortLabel} to validate`
      );
    }
  }

  // Spaced fraction equivalence for 1(iv)
  assert.deepEqual(
    evaluateExerciseQuestion(byLabel('1(iv)'), { questionType: 'expression', answer: '33 / 20' }),
    { isCorrect: true, answerCorrect: true }
  );

  // Q20 accepts '370 m' and '370'
  assert.deepEqual(
    evaluateExerciseQuestion(byLabel('20'), { questionType: 'expression', answer: '370 m' }),
    { isCorrect: true, answerCorrect: true }
  );
  assert.deepEqual(
    evaluateExerciseQuestion(byLabel('20'), { questionType: 'expression', answer: '370' }),
    { isCorrect: true, answerCorrect: true }
  );

  // Ordered dual-input rejects swapped values for Q4 and Q19
  assert.deepEqual(
    evaluateExerciseQuestion(byLabel('4'), {
      questionType: 'dual-input',
      valueA: '2',
      valueB: '6',
    }),
    { isCorrect: false, fieldACorrect: false, fieldBCorrect: false }
  );
  assert.deepEqual(
    evaluateExerciseQuestion(byLabel('19'), {
      questionType: 'dual-input',
      valueA: '5',
      valueB: '16',
    }),
    { isCorrect: false, fieldACorrect: false, fieldBCorrect: false }
  );
});

test('All 30 verified Chapter 5 (Ratio and Proportion) questions evaluate accurately', () => {
  assert.equal(VERIFIED_RATIO_PROP_EX1_QUESTIONS.length, 6);
  assert.equal(VERIFIED_RATIO_PROP_EX2_QUESTIONS.length, 5);
  assert.equal(VERIFIED_RATIO_PROP_EX3_QUESTIONS.length, 19);

  const all = [
    ...VERIFIED_RATIO_PROP_EX1_QUESTIONS,
    ...VERIFIED_RATIO_PROP_EX2_QUESTIONS,
    ...VERIFIED_RATIO_PROP_EX3_QUESTIONS,
  ];
  assert.equal(all.length, 30);

  for (const q of all) {
    if (q.questionType === 'mcq') {
      assert.equal(
        evaluateExerciseQuestion(q, { questionType: 'mcq', selectedOptionId: q.correctOptionId })
          .isCorrect,
        true,
        `Expected Ch. 5 ${q.id} correct option to validate`
      );
      for (const opt of q.options) {
        if (opt.id === q.correctOptionId) continue;
        assert.equal(
          evaluateExerciseQuestion(q, { questionType: 'mcq', selectedOptionId: opt.id }).isCorrect,
          false,
          `Expected Ch. 5 ${q.id} wrong option ${opt.id} to be rejected`
        );
      }
    } else if (q.questionType === 'expression') {
      assert.deepEqual(
        evaluateExerciseQuestion(q, { questionType: 'expression', answer: q.expectedAnswer }),
        { isCorrect: true, answerCorrect: true },
        `Expected Ch. 5 ${q.id} (${q.expectedAnswer}) to validate`
      );
    } else if (q.questionType === 'dual-input') {
      assert.deepEqual(
        evaluateExerciseQuestion(q, {
          questionType: 'dual-input',
          valueA: q.fieldA.expected,
          valueB: q.fieldB.expected,
        }),
        { isCorrect: true, fieldACorrect: true, fieldBCorrect: true },
        `Expected Ch. 5 ${q.id} to validate`
      );
    }
  }

  const ex1By = (label: string) =>
    VERIFIED_RATIO_PROP_EX1_QUESTIONS.find((q) => q.shortLabel === label)!;
  const ex3By = (label: string) =>
    VERIFIED_RATIO_PROP_EX3_QUESTIONS.find((q) => q.shortLabel === label)!;

  // Ex 1 Q2: 11.4 and 57/5 with/without unit
  for (const ans of ['11.4', '57/5', '11.4 km/h']) {
    assert.deepEqual(
      evaluateExerciseQuestion(ex1By('2'), { questionType: 'expression', answer: ans }),
      { isCorrect: true, answerCorrect: true }
    );
  }

  // Ex 1 Q4: 36/7 days
  assert.deepEqual(
    evaluateExerciseQuestion(ex1By('4'), { questionType: 'expression', answer: '36/7 days' }),
    { isCorrect: true, answerCorrect: true }
  );

  // Ex 1 Q5: strictly 25 / 25% and rejects 1
  assert.deepEqual(
    evaluateExerciseQuestion(ex1By('5'), { questionType: 'expression', answer: '25' }),
    { isCorrect: true, answerCorrect: true }
  );
  assert.deepEqual(
    evaluateExerciseQuestion(ex1By('5'), { questionType: 'expression', answer: '25%' }),
    { isCorrect: true, answerCorrect: true }
  );
  assert.deepEqual(
    evaluateExerciseQuestion(ex1By('5'), { questionType: 'expression', answer: '1' }),
    { isCorrect: false, answerCorrect: false }
  );

  // Ex 3 Q3: xy/2 and equivalent algebraic forms
  for (const equiv of ['xy/2', '(x*y)/2', '(xy)/2', '0.5xy', '(1/2)xy', 'yx/2']) {
    assert.deepEqual(
      evaluateExerciseQuestion(ex3By('3'), { questionType: 'expression', answer: equiv }),
      { isCorrect: true, answerCorrect: true },
      `Expected Ch. 5 Ex. 3 Q3 to accept ${equiv}`
    );
  }

  // Ex 3 Q6: unordered pair {12, 48}, strictly rejects 3
  assert.deepEqual(
    evaluateExerciseQuestion(ex3By('6'), {
      questionType: 'dual-input',
      valueA: '12',
      valueB: '48',
    }),
    { isCorrect: true, fieldACorrect: true, fieldBCorrect: true }
  );
  assert.deepEqual(
    evaluateExerciseQuestion(ex3By('6'), {
      questionType: 'dual-input',
      valueA: '48',
      valueB: '12',
    }),
    { isCorrect: true, fieldACorrect: true, fieldBCorrect: true }
  );
  assert.deepEqual(
    evaluateExerciseQuestion(ex3By('6'), {
      questionType: 'dual-input',
      valueA: '3',
      valueB: '48',
    }),
    { isCorrect: false, fieldACorrect: false, fieldBCorrect: true }
  );
  assert.deepEqual(
    evaluateExerciseQuestion(ex3By('6'), {
      questionType: 'dual-input',
      valueA: '12',
      valueB: '3',
    }),
    { isCorrect: false, fieldACorrect: true, fieldBCorrect: false }
  );

  // Ex 3 Q15: 144/5 and 28.8
  for (const equiv of ['144/5', '28.8', '144/5 days']) {
    assert.deepEqual(
      evaluateExerciseQuestion(ex3By('15'), { questionType: 'expression', answer: equiv }),
      { isCorrect: true, answerCorrect: true }
    );
  }
});

test('All 36 verified Chapter 6 (Coordinate Geometry) questions evaluate accurately', () => {
  assert.equal(VERIFIED_COORD_GEOM_EX1_QUESTIONS.length, 16);
  assert.equal(VERIFIED_COORD_GEOM_EX2_QUESTIONS.length, 6);
  assert.equal(VERIFIED_COORD_GEOM_EX3_QUESTIONS.length, 14);

  const all = [
    ...VERIFIED_COORD_GEOM_EX1_QUESTIONS,
    ...VERIFIED_COORD_GEOM_EX2_QUESTIONS,
    ...VERIFIED_COORD_GEOM_EX3_QUESTIONS,
  ];
  assert.equal(all.length, 36);

  for (const q of all) {
    if (q.questionType === 'mcq') {
      assert.equal(
        evaluateExerciseQuestion(q, { questionType: 'mcq', selectedOptionId: q.correctOptionId })
          .isCorrect,
        true,
        `Expected Ch. 6 ${q.id} correct option to validate`
      );
      for (const opt of q.options) {
        if (opt.id === q.correctOptionId) continue;
        assert.equal(
          evaluateExerciseQuestion(q, { questionType: 'mcq', selectedOptionId: opt.id }).isCorrect,
          false,
          `Expected Ch. 6 ${q.id} wrong option ${opt.id} to be rejected`
        );
      }
    } else if (q.questionType === 'expression') {
      assert.deepEqual(
        evaluateExerciseQuestion(q, { questionType: 'expression', answer: q.expectedAnswer }),
        { isCorrect: true, answerCorrect: true },
        `Expected Ch. 6 ${q.id} (${q.expectedAnswer}) to validate`
      );
    } else if (q.questionType === 'dual-input') {
      assert.deepEqual(
        evaluateExerciseQuestion(q, {
          questionType: 'dual-input',
          valueA: q.fieldA.expected,
          valueB: q.fieldB.expected,
        }),
        { isCorrect: true, fieldACorrect: true, fieldBCorrect: true },
        `Expected Ch. 6 ${q.id} to validate`
      );
    }
  }

  const ex1By = (label: string) =>
    VERIFIED_COORD_GEOM_EX1_QUESTIONS.find((q) => q.shortLabel === label)!;
  const ex2By = (label: string) =>
    VERIFIED_COORD_GEOM_EX2_QUESTIONS.find((q) => q.shortLabel === label)!;
  const ex3By = (label: string) =>
    VERIFIED_COORD_GEOM_EX3_QUESTIONS.find((q) => q.shortLabel === label)!;

  // Ex 1 Q4(c): explicitly uses Q(-2, -2), not (-3, -3)
  const q4c = ex1By('4(c)');
  assert.equal(q4c.questionType, 'mcq');
  assert.ok(q4c.options.find((o) => o.id === q4c.correctOptionId)?.text.includes('Q(-2, -2)'));
  assert.ok(!q4c.options.find((o) => o.id === q4c.correctOptionId)?.text.includes('(-3, -3)'));

  // Ex 2 Q5: accepts -1/3 and 1/-3
  for (const equiv of ['-1/3', '1/-3', '-1 / 3']) {
    assert.deepEqual(
      evaluateExerciseQuestion(ex2By('5'), { questionType: 'expression', answer: equiv }),
      { isCorrect: true, answerCorrect: true }
    );
  }

  // Ex 3 Q3: ordered dual-input accepting 13 and -43/5 or -8.6, rejecting swapped
  assert.deepEqual(
    evaluateExerciseQuestion(ex3By('3'), {
      questionType: 'dual-input',
      valueA: '13',
      valueB: '-43/5',
    }),
    { isCorrect: true, fieldACorrect: true, fieldBCorrect: true }
  );
  assert.deepEqual(
    evaluateExerciseQuestion(ex3By('3'), {
      questionType: 'dual-input',
      valueA: '13',
      valueB: '-8.6',
    }),
    { isCorrect: true, fieldACorrect: true, fieldBCorrect: true }
  );
  assert.deepEqual(
    evaluateExerciseQuestion(ex3By('3'), {
      questionType: 'dual-input',
      valueA: '-8.6',
      valueB: '13',
    }),
    { isCorrect: false, fieldACorrect: false, fieldBCorrect: false }
  );

  // Ex 3 Q5: ordered dual-input accepting -5/6 and 7/6, rejecting swapped
  assert.deepEqual(
    evaluateExerciseQuestion(ex3By('5'), {
      questionType: 'dual-input',
      valueA: '-5/6',
      valueB: '7/6',
    }),
    { isCorrect: true, fieldACorrect: true, fieldBCorrect: true }
  );
  assert.deepEqual(
    evaluateExerciseQuestion(ex3By('5'), {
      questionType: 'dual-input',
      valueA: '7/6',
      valueB: '-5/6',
    }),
    { isCorrect: false, fieldACorrect: false, fieldBCorrect: false }
  );

  // Ex 3 Q10: accepts 3/2 and 1.5
  for (const equiv of ['3/2', '1.5', '3 / 2']) {
    assert.deepEqual(
      evaluateExerciseQuestion(ex3By('10'), { questionType: 'expression', answer: equiv }),
      { isCorrect: true, answerCorrect: true }
    );
  }
});

test('All 12 verified Chapter 7 (Graphs) Exercise 1 questions evaluate accurately', () => {
  assert.equal(VERIFIED_GRAPHS_EX1_QUESTIONS.length, 12);
  assert.deepEqual(
    VERIFIED_GRAPHS_EX1_QUESTIONS.map((q) => q.shortLabel),
    ['1', '2', '3', '4', '5', '6(i)', '6(ii)', '7', '8', '9', '10(i)', '10(ii)']
  );

  for (const q of VERIFIED_GRAPHS_EX1_QUESTIONS) {
    if (q.questionType === 'mcq') {
      assert.equal(
        evaluateExerciseQuestion(q, { questionType: 'mcq', selectedOptionId: q.correctOptionId })
          .isCorrect,
        true,
        `Expected Ch. 7 ${q.id} correct option to validate`
      );
      for (const opt of q.options) {
        if (opt.id === q.correctOptionId) continue;
        assert.equal(
          evaluateExerciseQuestion(q, { questionType: 'mcq', selectedOptionId: opt.id }).isCorrect,
          false,
          `Expected Ch. 7 ${q.id} wrong option ${opt.id} to be rejected`
        );
      }
    } else if (q.questionType === 'expression') {
      assert.deepEqual(
        evaluateExerciseQuestion(q, { questionType: 'expression', answer: q.expectedAnswer }),
        { isCorrect: true, answerCorrect: true },
        `Expected Ch. 7 ${q.id} (${q.expectedAnswer}) to validate`
      );
    } else if (q.questionType === 'dual-input') {
      assert.deepEqual(
        evaluateExerciseQuestion(q, {
          questionType: 'dual-input',
          valueA: q.fieldA.expected,
          valueB: q.fieldB.expected,
        }),
        { isCorrect: true, fieldACorrect: true, fieldBCorrect: true },
        `Expected Ch. 7 ${q.id} to validate`
      );
    }
  }

  const byLabel = (label: string) =>
    VERIFIED_GRAPHS_EX1_QUESTIONS.find((q) => q.shortLabel === label)!;

  // Q3: constant slope = 15 (accepts with or without unit suffix ₹/year)
  assert.deepEqual(
    evaluateExerciseQuestion(byLabel('3'), { questionType: 'expression', answer: '15' }),
    { isCorrect: true, answerCorrect: true }
  );
  assert.deepEqual(
    evaluateExerciseQuestion(byLabel('3'), { questionType: 'expression', answer: '15 ₹/year' }),
    { isCorrect: true, answerCorrect: true }
  );
  assert.deepEqual(
    evaluateExerciseQuestion(byLabel('3'), { questionType: 'expression', answer: '5' }),
    { isCorrect: false, answerCorrect: false }
  );

  // Q4: confirms 4² = 16 (not 6)
  const q4 = byLabel('4');
  assert.equal(q4.questionType, 'mcq');
  const q4CorrectText = q4.options.find((o) => o.id === q4.correctOptionId)?.text ?? '';
  assert.ok(q4CorrectText.includes('(4, 16)'));
  assert.ok(q4CorrectText.includes('(-4, 16)'));
  assert.ok(q4CorrectText.includes('(0, 0)'));
  assert.ok(!q4CorrectText.includes('(4, 6)'));

  // Q6(ii): ordered dual-input accepting (32.5 or 65/2, 2), rejecting swapped
  assert.deepEqual(
    evaluateExerciseQuestion(byLabel('6(ii)'), {
      questionType: 'dual-input',
      valueA: '32.5',
      valueB: '2',
    }),
    { isCorrect: true, fieldACorrect: true, fieldBCorrect: true }
  );
  assert.deepEqual(
    evaluateExerciseQuestion(byLabel('6(ii)'), {
      questionType: 'dual-input',
      valueA: '65/2',
      valueB: '2',
    }),
    { isCorrect: true, fieldACorrect: true, fieldBCorrect: true }
  );
  assert.deepEqual(
    evaluateExerciseQuestion(byLabel('6(ii)'), {
      questionType: 'dual-input',
      valueA: '2',
      valueB: '32.5',
    }),
    { isCorrect: false, fieldACorrect: false, fieldBCorrect: false }
  );

  // Q10(ii): ordered dual-input accepting (90, 60), rejecting swapped
  assert.deepEqual(
    evaluateExerciseQuestion(byLabel('10(ii)'), {
      questionType: 'dual-input',
      valueA: '90',
      valueB: '60',
    }),
    { isCorrect: true, fieldACorrect: true, fieldBCorrect: true }
  );
  assert.deepEqual(
    evaluateExerciseQuestion(byLabel('10(ii)'), {
      questionType: 'dual-input',
      valueA: '60',
      valueB: '90',
    }),
    { isCorrect: false, fieldACorrect: false, fieldBCorrect: false }
  );
});

test('All 19 verified Chapter 8 (Banking and Taxation) questions evaluate accurately', () => {
  assert.equal(VERIFIED_BANKING_TAX_EX1_QUESTIONS.length, 12);
  assert.equal(VERIFIED_BANKING_TAX_EX2_QUESTIONS.length, 7);

  const all = [
    ...VERIFIED_BANKING_TAX_EX1_QUESTIONS,
    ...VERIFIED_BANKING_TAX_EX2_QUESTIONS,
  ];
  assert.equal(all.length, 19);

  for (const q of all) {
    if (q.questionType === 'expression') {
      assert.deepEqual(
        evaluateExerciseQuestion(q, { questionType: 'expression', answer: q.expectedAnswer }),
        { isCorrect: true, answerCorrect: true },
        `Expected Ch. 8 ${q.id} (${q.expectedAnswer}) to validate`
      );
    } else if (q.questionType === 'dual-input') {
      assert.deepEqual(
        evaluateExerciseQuestion(q, {
          questionType: 'dual-input',
          valueA: q.fieldA.expected,
          valueB: q.fieldB.expected,
        }),
        { isCorrect: true, fieldACorrect: true, fieldBCorrect: true },
        `Expected Ch. 8 ${q.id} to validate`
      );
    }
  }

  const ex1By = (label: string) =>
    VERIFIED_BANKING_TAX_EX1_QUESTIONS.find((q) => q.shortLabel === label)!;
  const ex2By = (label: string) =>
    VERIFIED_BANKING_TAX_EX2_QUESTIONS.find((q) => q.shortLabel === label)!;

  // Ex 1 Q1: 3787.5 / 3787.50 / ₹3787.50, steps contain 187.50 and never 189.5
  for (const equiv of ['3787.5', '3787.50', '₹3787.50']) {
    assert.deepEqual(
      evaluateExerciseQuestion(ex1By('1'), { questionType: 'expression', answer: equiv }),
      { isCorrect: true, answerCorrect: true }
    );
  }
  const q1 = ex1By('1');
  assert.equal(q1.questionType, 'expression');
  assert.ok(q1.solutionWorking.includes('187.50'));
  assert.ok(!q1.solutionWorking.includes('189.5'));

  // Ex 1 Q10: accepts 54121.61, 54121.6, and 54121.60
  for (const equiv of ['54121.61', '54121.6', '54121.60', '₹54121.61']) {
    assert.deepEqual(
      evaluateExerciseQuestion(ex1By('10'), { questionType: 'expression', answer: equiv }),
      { isCorrect: true, answerCorrect: true },
      `Expected Ex 1 Q10 to accept ${equiv}`
    );
  }

  // Ex 1 Q12: accepts 22510.18 and 22510.17
  for (const equiv of ['22510.18', '22510.17', '₹22510.18']) {
    assert.deepEqual(
      evaluateExerciseQuestion(ex1By('12'), { questionType: 'expression', answer: equiv }),
      { isCorrect: true, answerCorrect: true },
      `Expected Ex 1 Q12 to accept ${equiv}`
    );
  }

  // Ex 2 Q4 = 528, Ex 2 Q5 = 23175
  assert.deepEqual(
    evaluateExerciseQuestion(ex2By('4'), { questionType: 'expression', answer: '528' }),
    { isCorrect: true, answerCorrect: true }
  );
  assert.deepEqual(
    evaluateExerciseQuestion(ex2By('4'), { questionType: 'expression', answer: '₹528' }),
    { isCorrect: true, answerCorrect: true }
  );
  assert.deepEqual(
    evaluateExerciseQuestion(ex2By('5'), { questionType: 'expression', answer: '23175' }),
    { isCorrect: true, answerCorrect: true }
  );

  // Ex 2 Q6: ordered dual-input accepting (31312, 14812), rejecting swapped
  assert.deepEqual(
    evaluateExerciseQuestion(ex2By('6'), {
      questionType: 'dual-input',
      valueA: '31312',
      valueB: '14812',
    }),
    { isCorrect: true, fieldACorrect: true, fieldBCorrect: true }
  );
  assert.deepEqual(
    evaluateExerciseQuestion(ex2By('6'), {
      questionType: 'dual-input',
      valueA: '14812',
      valueB: '31312',
    }),
    { isCorrect: false, fieldACorrect: false, fieldBCorrect: false }
  );
});

test('All 38 verified Chapter 9 (Trigonometric Equations and Identities) questions evaluate accurately', () => {
  assert.equal(VERIFIED_TRIGO_EX1_QUESTIONS.length, 11);
  assert.equal(VERIFIED_TRIGO_EX2_QUESTIONS.length, 5);
  assert.equal(VERIFIED_TRIGO_EX3_QUESTIONS.length, 22);

  const all = [
    ...VERIFIED_TRIGO_EX1_QUESTIONS,
    ...VERIFIED_TRIGO_EX2_QUESTIONS,
    ...VERIFIED_TRIGO_EX3_QUESTIONS,
  ];
  assert.equal(all.length, 38);

  for (const q of all) {
    if (q.questionType === 'mcq') {
      assert.equal(
        evaluateExerciseQuestion(q, { questionType: 'mcq', selectedOptionId: q.correctOptionId })
          .isCorrect,
        true,
        `Expected Ch. 9 ${q.id} correct option to validate`
      );
      for (const opt of q.options) {
        if (opt.id === q.correctOptionId) continue;
        assert.equal(
          evaluateExerciseQuestion(q, { questionType: 'mcq', selectedOptionId: opt.id }).isCorrect,
          false,
          `Expected Ch. 9 ${q.id} wrong option ${opt.id} to be rejected`
        );
      }
    } else if (q.questionType === 'expression') {
      assert.deepEqual(
        evaluateExerciseQuestion(q, { questionType: 'expression', answer: q.expectedAnswer }),
        { isCorrect: true, answerCorrect: true },
        `Expected Ch. 9 ${q.id} (${q.expectedAnswer}) to validate`
      );
    } else if (q.questionType === 'dual-input') {
      assert.deepEqual(
        evaluateExerciseQuestion(q, {
          questionType: 'dual-input',
          valueA: q.fieldA.expected,
          valueB: q.fieldB.expected,
        }),
        { isCorrect: true, fieldACorrect: true, fieldBCorrect: true },
        `Expected Ch. 9 ${q.id} to validate`
      );
    }
  }

  const ex2By = (label: string) =>
    VERIFIED_TRIGO_EX2_QUESTIONS.find((q) => q.shortLabel === label)!;
  const ex3By = (label: string) =>
    VERIFIED_TRIGO_EX3_QUESTIONS.find((q) => q.shortLabel === label)!;

  // Ex 2 (i): unordered pair 30° & 90°, rejects 30° & 30°
  for (const [a, b] of [
    ['30', '90'],
    ['90', '30'],
    ['30°', '90°'],
    ['90°', '30°'],
  ]) {
    assert.deepEqual(
      evaluateExerciseQuestion(ex2By('(i)'), { questionType: 'dual-input', valueA: a, valueB: b }),
      { isCorrect: true, fieldACorrect: true, fieldBCorrect: true }
    );
  }
  assert.deepEqual(
    evaluateExerciseQuestion(ex2By('(i)'), { questionType: 'dual-input', valueA: '30', valueB: '30' }),
    { isCorrect: false, fieldACorrect: true, fieldBCorrect: false }
  );

  // Ex 2 (iv): unordered pair 0° & 60°, rejects 0° & 0°
  assert.deepEqual(
    evaluateExerciseQuestion(ex2By('(iv)'), { questionType: 'dual-input', valueA: '0', valueB: '60' }),
    { isCorrect: true, fieldACorrect: true, fieldBCorrect: true }
  );
  assert.deepEqual(
    evaluateExerciseQuestion(ex2By('(iv)'), { questionType: 'dual-input', valueA: '60°', valueB: '0°' }),
    { isCorrect: true, fieldACorrect: true, fieldBCorrect: true }
  );
  assert.deepEqual(
    evaluateExerciseQuestion(ex2By('(iv)'), { questionType: 'dual-input', valueA: '0', valueB: '0' }),
    { isCorrect: false, fieldACorrect: true, fieldBCorrect: false }
  );

  // Ex 2 (v): 60 / 60°, working explicitly says cos 60° and never cos 30°
  const ex2Q5 = ex2By('(v)');
  assert.equal(ex2Q5.questionType, 'expression');
  assert.ok(ex2Q5.solutionWorking.includes('cos 60°'));
  assert.ok(!ex2Q5.solutionWorking.includes('cos 30°'));
  assert.deepEqual(
    evaluateExerciseQuestion(ex2Q5, { questionType: 'expression', answer: '60' }),
    { isCorrect: true, answerCorrect: true }
  );
  assert.deepEqual(
    evaluateExerciseQuestion(ex2Q5, { questionType: 'expression', answer: '60°' }),
    { isCorrect: true, answerCorrect: true }
  );

  // Ex 3 Q2(ii): accepts 1/2 and 0.5
  for (const equiv of ['1/2', '0.5']) {
    assert.deepEqual(
      evaluateExerciseQuestion(ex3By('2(ii)'), { questionType: 'expression', answer: equiv }),
      { isCorrect: true, answerCorrect: true }
    );
  }

  // Ex 3 Q3(v): accepts 9/2 and 4.5
  for (const equiv of ['9/2', '4.5']) {
    assert.deepEqual(
      evaluateExerciseQuestion(ex3By('3(v)'), { questionType: 'expression', answer: equiv }),
      { isCorrect: true, answerCorrect: true }
    );
  }

  // Ex 3 Q9: accepts 42 and 42°
  for (const equiv of ['42', '42°']) {
    assert.deepEqual(
      evaluateExerciseQuestion(ex3By('9'), { questionType: 'expression', answer: equiv }),
      { isCorrect: true, answerCorrect: true }
    );
  }

  // Ex 3 Q12: accepts x^2 + x - 1 and x² + x - 1
  for (const equiv of ['x^2 + x - 1', 'x² + x - 1']) {
    assert.deepEqual(
      evaluateExerciseQuestion(ex3By('12'), { questionType: 'expression', answer: equiv }),
      { isCorrect: true, answerCorrect: true }
    );
  }
});

test('All 11 verified Chapter 10 (Height and Distance) Exercise 1 questions evaluate accurately', () => {
  assert.equal(VERIFIED_HEIGHT_DIST_EX1_QUESTIONS.length, 11);
  assert.deepEqual(
    VERIFIED_HEIGHT_DIST_EX1_QUESTIONS.map((q) => q.shortLabel),
    ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11']
  );

  for (const q of VERIFIED_HEIGHT_DIST_EX1_QUESTIONS) {
    if (q.questionType === 'mcq') {
      assert.equal(
        evaluateExerciseQuestion(q, { questionType: 'mcq', selectedOptionId: q.correctOptionId })
          .isCorrect,
        true,
        `Expected Ch. 10 ${q.id} correct option to validate`
      );
      for (const opt of q.options) {
        if (opt.id === q.correctOptionId) continue;
        assert.equal(
          evaluateExerciseQuestion(q, { questionType: 'mcq', selectedOptionId: opt.id }).isCorrect,
          false,
          `Expected Ch. 10 ${q.id} wrong option ${opt.id} to be rejected`
        );
      }
    } else if (q.questionType === 'expression') {
      assert.deepEqual(
        evaluateExerciseQuestion(q, { questionType: 'expression', answer: q.expectedAnswer }),
        { isCorrect: true, answerCorrect: true },
        `Expected Ch. 10 ${q.id} (${q.expectedAnswer}) to validate`
      );
    } else if (q.questionType === 'dual-input') {
      assert.deepEqual(
        evaluateExerciseQuestion(q, {
          questionType: 'dual-input',
          valueA: q.fieldA.expected,
          valueB: q.fieldB.expected,
        }),
        { isCorrect: true, fieldACorrect: true, fieldBCorrect: true },
        `Expected Ch. 10 ${q.id} to validate`
      );
    }
  }

  const byLabel = (label: string) =>
    VERIFIED_HEIGHT_DIST_EX1_QUESTIONS.find((q) => q.shortLabel === label)!;

  // Q1: 30√3 m
  const q1 = byLabel('1');
  assert.equal(q1.questionType, 'mcq');
  assert.equal(q1.options.find((o) => o.id === q1.correctOptionId)?.text, '30√3 m');

  // Q2: 60 / 60°
  for (const equiv of ['60', '60°']) {
    assert.deepEqual(
      evaluateExerciseQuestion(byLabel('2'), { questionType: 'expression', answer: equiv }),
      { isCorrect: true, answerCorrect: true }
    );
  }

  // Q3: 120 / 120 m
  for (const equiv of ['120', '120 m']) {
    assert.deepEqual(
      evaluateExerciseQuestion(byLabel('3'), { questionType: 'expression', answer: equiv }),
      { isCorrect: true, answerCorrect: true }
    );
  }

  // Q4: 45 / 45 m
  for (const equiv of ['45', '45 m']) {
    assert.deepEqual(
      evaluateExerciseQuestion(byLabel('4'), { questionType: 'expression', answer: equiv }),
      { isCorrect: true, answerCorrect: true }
    );
  }

  // Q5: 109.28 / 109.280 / 109.28 m
  for (const equiv of ['109.28', '109.280', '109.28 m']) {
    assert.deepEqual(
      evaluateExerciseQuestion(byLabel('5'), { questionType: 'expression', answer: equiv }),
      { isCorrect: true, answerCorrect: true }
    );
  }

  // Q6: complementary angle proof
  const q6 = byLabel('6');
  assert.equal(q6.questionType, 'mcq');
  assert.ok(q6.options.find((o) => o.id === q6.correctOptionId)?.text.includes('h = √(ab)'));

  // Q7: ordered dual-input (60, 25.98), rejects swapped
  assert.deepEqual(
    evaluateExerciseQuestion(byLabel('7'), {
      questionType: 'dual-input',
      valueA: '60',
      valueB: '25.98',
    }),
    { isCorrect: true, fieldACorrect: true, fieldBCorrect: true }
  );
  assert.deepEqual(
    evaluateExerciseQuestion(byLabel('7'), {
      questionType: 'dual-input',
      valueA: '60 m',
      valueB: '25.98 m',
    }),
    { isCorrect: true, fieldACorrect: true, fieldBCorrect: true }
  );
  assert.deepEqual(
    evaluateExerciseQuestion(byLabel('7'), {
      questionType: 'dual-input',
      valueA: '25.98',
      valueB: '60',
    }),
    { isCorrect: false, fieldACorrect: false, fieldBCorrect: false }
  );

  // Q8: 17.32 / 17.32 m
  for (const equiv of ['17.32', '17.32 m']) {
    assert.deepEqual(
      evaluateExerciseQuestion(byLabel('8'), { questionType: 'expression', answer: equiv }),
      { isCorrect: true, answerCorrect: true }
    );
  }

  // Q9: 20 / 20 m
  for (const equiv of ['20', '20 m']) {
    assert.deepEqual(
      evaluateExerciseQuestion(byLabel('9'), { questionType: 'expression', answer: equiv }),
      { isCorrect: true, answerCorrect: true }
    );
  }

  // Q10: exact pole height and distances
  const q10 = byLabel('10');
  assert.equal(q10.questionType, 'mcq');
  assert.equal(
    q10.options.find((o) => o.id === q10.correctOptionId)?.text,
    'Height = 10√3 m; Distances = 30 m (from first pole) and 10 m (from second pole)'
  );

  // Q11: 90(√3 − 1) m
  const q11 = byLabel('11');
  assert.equal(q11.questionType, 'mcq');
  assert.equal(q11.options.find((o) => o.id === q11.correctOptionId)?.text, '90(√3 − 1) m');
});

test('All 42 verified Chapter 11 (Similarity in Geometrical Shapes) questions across Exercises 1-5 evaluate accurately', () => {
  const allSets = [
    { name: 'Ex 1', questions: VERIFIED_SIMILARITY_EX1_QUESTIONS, count: 3 },
    { name: 'Ex 2', questions: VERIFIED_SIMILARITY_EX2_QUESTIONS, count: 10 },
    { name: 'Ex 3', questions: VERIFIED_SIMILARITY_EX3_QUESTIONS, count: 10 },
    { name: 'Ex 4', questions: VERIFIED_SIMILARITY_EX4_QUESTIONS, count: 9 },
    { name: 'Ex 5', questions: VERIFIED_SIMILARITY_EX5_QUESTIONS, count: 10 },
  ];

  for (const set of allSets) {
    assert.equal(set.questions.length, set.count, `Expected Ch. 11 ${set.name} length ${set.count}`);
    for (const q of set.questions) {
      if (q.questionType === 'mcq') {
        assert.equal(
          evaluateExerciseQuestion(q, { questionType: 'mcq', selectedOptionId: q.correctOptionId })
            .isCorrect,
          true,
          `Expected Ch. 11 ${q.id} correct option to validate`
        );
        for (const opt of q.options) {
          if (opt.id === q.correctOptionId) continue;
          assert.equal(
            evaluateExerciseQuestion(q, { questionType: 'mcq', selectedOptionId: opt.id }).isCorrect,
            false,
            `Expected Ch. 11 ${q.id} wrong option ${opt.id} to be rejected`
          );
        }
      } else if (q.questionType === 'expression') {
        assert.deepEqual(
          evaluateExerciseQuestion(q, { questionType: 'expression', answer: q.expectedAnswer }),
          { isCorrect: true, answerCorrect: true },
          `Expected Ch. 11 ${q.id} (${q.expectedAnswer}) to validate`
        );
      } else if (q.questionType === 'dual-input') {
        assert.deepEqual(
          evaluateExerciseQuestion(q, {
            questionType: 'dual-input',
            valueA: q.fieldA.expected,
            valueB: q.fieldB.expected,
          }),
          { isCorrect: true, fieldACorrect: true, fieldBCorrect: true },
          `Expected Ch. 11 ${q.id} to validate`
        );
      }
    }
  }

  const byId = (list: typeof VERIFIED_SIMILARITY_EX1_QUESTIONS, id: string) =>
    list.find((q) => q.id === id)!;

  // Ex 1 Q3: accepts 10.5, 21/2, and with ' km'
  for (const equiv of ['10.5', '21/2', '10.5 km', '21/2 km']) {
    assert.deepEqual(
      evaluateExerciseQuestion(byId(VERIFIED_SIMILARITY_EX1_QUESTIONS, 'cgbse-g10-math-c11-ex1-q3'), {
        questionType: 'expression',
        answer: equiv,
      }),
      { isCorrect: true, answerCorrect: true }
    );
  }

  // Ex 2 Q6(i)-(iii): 2-option boolean MCQs (No, Yes, Yes)
  assert.equal(
    evaluateExerciseQuestion(byId(VERIFIED_SIMILARITY_EX2_QUESTIONS, 'cgbse-g10-math-c11-ex2-q6-1'), {
      questionType: 'mcq',
      selectedOptionId: 'opt-b',
    }).isCorrect,
    true
  );
  assert.equal(
    evaluateExerciseQuestion(byId(VERIFIED_SIMILARITY_EX2_QUESTIONS, 'cgbse-g10-math-c11-ex2-q6-2'), {
      questionType: 'mcq',
      selectedOptionId: 'opt-a',
    }).isCorrect,
    true
  );
  assert.equal(
    evaluateExerciseQuestion(byId(VERIFIED_SIMILARITY_EX2_QUESTIONS, 'cgbse-g10-math-c11-ex2-q6-3'), {
      questionType: 'mcq',
      selectedOptionId: 'opt-a',
    }).isCorrect,
    true
  );

  // Ex 3 Q1(i-ii): ordered dual-input (1.7, 4), rejects swapped
  assert.deepEqual(
    evaluateExerciseQuestion(byId(VERIFIED_SIMILARITY_EX3_QUESTIONS, 'cgbse-g10-math-c11-ex3-q1-1'), {
      questionType: 'dual-input',
      valueA: '1.7',
      valueB: '4',
    }),
    { isCorrect: true, fieldACorrect: true, fieldBCorrect: true }
  );
  assert.deepEqual(
    evaluateExerciseQuestion(byId(VERIFIED_SIMILARITY_EX3_QUESTIONS, 'cgbse-g10-math-c11-ex3-q1-1'), {
      questionType: 'dual-input',
      valueA: '4',
      valueB: '1.7',
    }),
    { isCorrect: false, fieldACorrect: false, fieldBCorrect: false }
  );

  // Ex 4 Q1: ordered dual-input (9, 5.4) and accepts fraction equivalent 27/5
  assert.deepEqual(
    evaluateExerciseQuestion(byId(VERIFIED_SIMILARITY_EX4_QUESTIONS, 'cgbse-g10-math-c11-ex4-q1'), {
      questionType: 'dual-input',
      valueA: '9',
      valueB: '27/5',
    }),
    { isCorrect: true, fieldACorrect: true, fieldBCorrect: true }
  );

  // Ex 4 Q7: ordered dual-input (15, 9), explicitly rejects (5, 3) and swapped (9, 15)
  assert.deepEqual(
    evaluateExerciseQuestion(byId(VERIFIED_SIMILARITY_EX4_QUESTIONS, 'cgbse-g10-math-c11-ex4-q7'), {
      questionType: 'dual-input',
      valueA: '15',
      valueB: '9',
    }),
    { isCorrect: true, fieldACorrect: true, fieldBCorrect: true }
  );
  assert.deepEqual(
    evaluateExerciseQuestion(byId(VERIFIED_SIMILARITY_EX4_QUESTIONS, 'cgbse-g10-math-c11-ex4-q7'), {
      questionType: 'dual-input',
      valueA: '5',
      valueB: '3',
    }),
    { isCorrect: false, fieldACorrect: false, fieldBCorrect: false }
  );
  assert.deepEqual(
    evaluateExerciseQuestion(byId(VERIFIED_SIMILARITY_EX4_QUESTIONS, 'cgbse-g10-math-c11-ex4-q7'), {
      questionType: 'dual-input',
      valueA: '9',
      valueB: '15',
    }),
    { isCorrect: false, fieldACorrect: false, fieldBCorrect: false }
  );

  // Ex 5 Q9: ordered dual-input (108, 11500) with and without ' inches'
  assert.deepEqual(
    evaluateExerciseQuestion(byId(VERIFIED_SIMILARITY_EX5_QUESTIONS, 'cgbse-g10-math-c11-ex5-q9'), {
      questionType: 'dual-input',
      valueA: '108 inches',
      valueB: '11500 inches',
    }),
    { isCorrect: true, fieldACorrect: true, fieldBCorrect: true }
  );
});

test('All 36 verified Chapter 12 (Circle and Tangents) questions across Exercises 1-5 evaluate accurately', () => {
  const allSets = [
    { name: 'Ex 1', questions: VERIFIED_CIRCLES_EX1_QUESTIONS, count: 8 },
    { name: 'Ex 2', questions: VERIFIED_CIRCLES_EX2_QUESTIONS, count: 5 },
    { name: 'Ex 3', questions: VERIFIED_CIRCLES_EX3_QUESTIONS, count: 8 },
    { name: 'Ex 4', questions: VERIFIED_CIRCLES_EX4_QUESTIONS, count: 9 },
    { name: 'Ex 5', questions: VERIFIED_CIRCLES_EX5_QUESTIONS, count: 6 },
  ];

  for (const set of allSets) {
    assert.equal(set.questions.length, set.count, `Expected Ch. 12 ${set.name} length ${set.count}`);
    for (const q of set.questions) {
      if (q.questionType === 'mcq') {
        assert.equal(
          evaluateExerciseQuestion(q, { questionType: 'mcq', selectedOptionId: q.correctOptionId })
            .isCorrect,
          true,
          `Expected Ch. 12 ${q.id} correct option to validate`
        );
        for (const opt of q.options) {
          if (opt.id === q.correctOptionId) continue;
          assert.equal(
            evaluateExerciseQuestion(q, { questionType: 'mcq', selectedOptionId: opt.id }).isCorrect,
            false,
            `Expected Ch. 12 ${q.id} wrong option ${opt.id} to be rejected`
          );
        }
      } else if (q.questionType === 'expression') {
        assert.deepEqual(
          evaluateExerciseQuestion(q, { questionType: 'expression', answer: q.expectedAnswer }),
          { isCorrect: true, answerCorrect: true },
          `Expected Ch. 12 ${q.id} (${q.expectedAnswer}) to validate`
        );
      } else if (q.questionType === 'dual-input') {
        assert.deepEqual(
          evaluateExerciseQuestion(q, {
            questionType: 'dual-input',
            valueA: q.fieldA.expected,
            valueB: q.fieldB.expected,
          }),
          { isCorrect: true, fieldACorrect: true, fieldBCorrect: true },
          `Expected Ch. 12 ${q.id} to validate`
        );
      }
    }
  }

  const byId = (list: typeof VERIFIED_CIRCLES_EX1_QUESTIONS, id: string) =>
    list.find((q) => q.id === id)!;

  // Ex 1 Q4 = 15 (with and without ' cm')
  for (const equiv of ['15', '15 cm']) {
    assert.deepEqual(
      evaluateExerciseQuestion(byId(VERIFIED_CIRCLES_EX1_QUESTIONS, 'cgbse-g10-math-c12-ex1-q4'), {
        questionType: 'expression',
        answer: equiv,
      }),
      { isCorrect: true, answerCorrect: true }
    );
  }

  // Ex 2 Q2 = 26 and Q4 = 24
  for (const equiv of ['26', '26 cm']) {
    assert.deepEqual(
      evaluateExerciseQuestion(byId(VERIFIED_CIRCLES_EX2_QUESTIONS, 'cgbse-g10-math-c12-ex2-q2'), {
        questionType: 'expression',
        answer: equiv,
      }),
      { isCorrect: true, answerCorrect: true }
    );
  }
  for (const equiv of ['24', '24 cm']) {
    assert.deepEqual(
      evaluateExerciseQuestion(byId(VERIFIED_CIRCLES_EX2_QUESTIONS, 'cgbse-g10-math-c12-ex2-q4'), {
        questionType: 'expression',
        answer: equiv,
      }),
      { isCorrect: true, answerCorrect: true }
    );
  }

  // Ex 3 Q2 = 80 and Q7 = 80 (with AD ∥ BC proof included in steps)
  for (const equiv of ['80', '80°']) {
    assert.deepEqual(
      evaluateExerciseQuestion(byId(VERIFIED_CIRCLES_EX3_QUESTIONS, 'cgbse-g10-math-c12-ex3-q2'), {
        questionType: 'expression',
        answer: equiv,
      }),
      { isCorrect: true, answerCorrect: true }
    );
    assert.deepEqual(
      evaluateExerciseQuestion(byId(VERIFIED_CIRCLES_EX3_QUESTIONS, 'cgbse-g10-math-c12-ex3-q7'), {
        questionType: 'expression',
        answer: equiv,
      }),
      { isCorrect: true, answerCorrect: true }
    );
  }
  const ex3Q7 = byId(VERIFIED_CIRCLES_EX3_QUESTIONS, 'cgbse-g10-math-c12-ex3-q7');
  assert.equal(ex3Q7.questionType, 'expression');
  assert.ok(ex3Q7.steps.some((s) => s.calculation.includes('AD ∥ BC')));

  // Ex 4 Q2 = ordered dual-input (104, 104)
  assert.deepEqual(
    evaluateExerciseQuestion(byId(VERIFIED_CIRCLES_EX4_QUESTIONS, 'cgbse-g10-math-c12-ex4-q2'), {
      questionType: 'dual-input',
      valueA: '104°',
      valueB: '104°',
    }),
    { isCorrect: true, fieldACorrect: true, fieldBCorrect: true }
  );

  // Ex 4 Q6 = ordered dual-input (30, 20), rejects swapped (20, 30)
  assert.deepEqual(
    evaluateExerciseQuestion(byId(VERIFIED_CIRCLES_EX4_QUESTIONS, 'cgbse-g10-math-c12-ex4-q6'), {
      questionType: 'dual-input',
      valueA: '30°',
      valueB: '20°',
    }),
    { isCorrect: true, fieldACorrect: true, fieldBCorrect: true }
  );
  assert.deepEqual(
    evaluateExerciseQuestion(byId(VERIFIED_CIRCLES_EX4_QUESTIONS, 'cgbse-g10-math-c12-ex4-q6'), {
      questionType: 'dual-input',
      valueA: '20',
      valueB: '30',
    }),
    { isCorrect: false, fieldACorrect: false, fieldBCorrect: false }
  );

  // Ex 5 Q2 = 40
  for (const equiv of ['40', '40°']) {
    assert.deepEqual(
      evaluateExerciseQuestion(byId(VERIFIED_CIRCLES_EX5_QUESTIONS, 'cgbse-g10-math-c12-ex5-q2'), {
        questionType: 'expression',
        answer: equiv,
      }),
      { isCorrect: true, answerCorrect: true }
    );
  }
});

test('All 22 verified Chapter 13 Geometrical Constructions questions evaluate accurately via evaluateExerciseQuestion', () => {
  const ex1 = VERIFIED_CONSTRUCTIONS_EX1_QUESTIONS;
  const ex2 = VERIFIED_CONSTRUCTIONS_EX2_QUESTIONS;
  const ex3 = VERIFIED_CONSTRUCTIONS_EX3_QUESTIONS;
  assert.equal(ex1.length, 6);
  assert.equal(ex2.length, 4);
  assert.equal(ex3.length, 12);

  const allQuestions = [...ex1, ...ex2, ...ex3];
  assert.equal(allQuestions.length, 22);

  for (const q of allQuestions) {
    assert.ok(q.steps && q.steps.length >= 3, `Expected numbered construction steps for ${q.id}`);
    if (q.questionType === 'mcq') {
      const correct = evaluateExerciseQuestion(q, {
        questionType: 'mcq',
        selectedOptionId: q.correctOptionId,
      });
      assert.equal(correct.isCorrect, true, `Expected ${q.id} correct option to pass`);
      const wrongOpt = q.options.find((opt) => opt.id !== q.correctOptionId);
      assert.ok(wrongOpt, `Expected distractor option for ${q.id}`);
      const wrong = evaluateExerciseQuestion(q, {
        questionType: 'mcq',
        selectedOptionId: wrongOpt.id,
      });
      assert.equal(wrong.isCorrect, false, `Expected ${q.id} distractor option to fail`);
    } else if (q.questionType === 'expression') {
      const correct = evaluateExerciseQuestion(q, {
        questionType: 'expression',
        answer: q.expectedAnswer,
      });
      assert.equal(correct.isCorrect, true, `Expected ${q.id} expected answer to pass`);
      const wrong = evaluateExerciseQuestion(q, {
        questionType: 'expression',
        answer: '999',
      });
      assert.equal(wrong.isCorrect, false, `Expected ${q.id} wrong answer to fail`);
    } else {
      assert.fail(`Unexpected question type ${q.questionType} in ${q.id}`);
    }
  }

  const byId = (list: typeof allQuestions, id: string) => {
    const found = list.find((item) => item.id === id);
    assert.ok(found, `Missing question ${id}`);
    return found;
  };

  // Explicit check: Ex 1 Q4(a) = No (r + s = 3.4 < 3.8 = t)
  const ex1Q4a = byId(ex1, 'cgbse-g10-math-c13-ex1-q4a');
  assert.equal(ex1Q4a.questionType, 'mcq');
  assert.equal(ex1Q4a.options.find((o) => o.id === ex1Q4a.correctOptionId)?.text.startsWith('No'), true);
  assert.deepEqual(
    evaluateExerciseQuestion(ex1Q4a, { questionType: 'mcq', selectedOptionId: 'opt-b' }),
    { isCorrect: true, choiceCorrect: true }
  );

  // Explicit check: Ex 1 Q4(b) = No (degenerate 2.2 + 3.8 = 6.0)
  const ex1Q4b = byId(ex1, 'cgbse-g10-math-c13-ex1-q4b');
  assert.equal(ex1Q4b.questionType, 'mcq');
  assert.equal(ex1Q4b.options.find((o) => o.id === ex1Q4b.correctOptionId)?.text.startsWith('No'), true);
  assert.deepEqual(
    evaluateExerciseQuestion(ex1Q4b, { questionType: 'mcq', selectedOptionId: 'opt-b' }),
    { isCorrect: true, choiceCorrect: true }
  );
  assert.ok(ex1Q4b.explanation.includes('5.0 cm'));

  // Explicit check: Ex 1 Q5 = 180
  for (const equiv of ['180', '180°']) {
    assert.deepEqual(
      evaluateExerciseQuestion(byId(ex1, 'cgbse-g10-math-c13-ex1-q5'), {
        questionType: 'expression',
        answer: equiv,
      }),
      { isCorrect: true, answerCorrect: true }
    );
  }

  // Explicit check: Ex 2 Q2 enforces scale factor 4/3 for PQ = (3/4)AB
  const ex2Q2 = byId(ex2, 'cgbse-g10-math-c13-ex2-q2');
  assert.equal(ex2Q2.questionType, 'mcq');
  const ex2Q2CorrectText = ex2Q2.options.find((o) => o.id === ex2Q2.correctOptionId)?.text ?? '';
  assert.ok(ex2Q2CorrectText.includes('4/3'));
  assert.ok(ex2Q2CorrectText.includes('join Q₃ to R'));
  assert.ok(ex2Q2CorrectText.includes('Q₄'));
  assert.deepEqual(
    evaluateExerciseQuestion(ex2Q2, { questionType: 'mcq', selectedOptionId: 'opt-a' }),
    { isCorrect: false, choiceCorrect: false }
  );
  assert.deepEqual(
    evaluateExerciseQuestion(ex2Q2, { questionType: 'mcq', selectedOptionId: 'opt-c' }),
    { isCorrect: true, choiceCorrect: true }
  );

  // Explicit check: Ex 3 Q5 = Yes (incentre and circumcentre coincide in equilateral triangle)
  const ex3Q5 = byId(ex3, 'cgbse-g10-math-c13-ex3-q5');
  assert.equal(ex3Q5.questionType, 'mcq');
  assert.equal(ex3Q5.options.find((o) => o.id === ex3Q5.correctOptionId)?.text.startsWith('Yes'), true);
  assert.deepEqual(
    evaluateExerciseQuestion(ex3Q5, { questionType: 'mcq', selectedOptionId: 'opt-a' }),
    { isCorrect: true, choiceCorrect: true }
  );
});

test('All 32 verified Chapter 14 Proof of Mathematical Statements questions evaluate accurately via evaluateExerciseQuestion', () => {
  const ex1 = VERIFIED_PROOFS_EX1_QUESTIONS;
  const ex2 = VERIFIED_PROOFS_EX2_QUESTIONS;
  const ex3 = VERIFIED_PROOFS_EX3_QUESTIONS;
  assert.equal(ex1.length, 15);
  assert.equal(ex2.length, 12);
  assert.equal(ex3.length, 5);

  const allQuestions = [...ex1, ...ex2, ...ex3];
  assert.equal(allQuestions.length, 32);

  for (const q of allQuestions) {
    assert.ok(q.steps && q.steps.length >= 3, `Expected step-by-step proof for ${q.id}`);
    if (q.questionType === 'mcq') {
      const correct = evaluateExerciseQuestion(q, {
        questionType: 'mcq',
        selectedOptionId: q.correctOptionId,
      });
      assert.equal(correct.isCorrect, true, `Expected ${q.id} correct option to pass`);
      const wrongOpt = q.options.find((opt) => opt.id !== q.correctOptionId);
      assert.ok(wrongOpt, `Expected distractor option for ${q.id}`);
      const wrong = evaluateExerciseQuestion(q, {
        questionType: 'mcq',
        selectedOptionId: wrongOpt.id,
      });
      assert.equal(wrong.isCorrect, false, `Expected ${q.id} distractor option to fail`);
    } else if (q.questionType === 'expression') {
      const correct = evaluateExerciseQuestion(q, {
        questionType: 'expression',
        answer: q.expectedAnswer,
      });
      assert.equal(correct.isCorrect, true, `Expected ${q.id} expected answer to pass`);
      const wrong = evaluateExerciseQuestion(q, {
        questionType: 'expression',
        answer: '999',
      });
      assert.equal(wrong.isCorrect, false, `Expected ${q.id} wrong answer to fail`);
    } else if (q.questionType === 'dual-input') {
      const correct = evaluateExerciseQuestion(q, {
        questionType: 'dual-input',
        valueA: q.fieldA.expected,
        valueB: q.fieldB.expected,
      });
      assert.equal(correct.isCorrect, true, `Expected ${q.id} expected pair to pass`);
      const wrong = evaluateExerciseQuestion(q, {
        questionType: 'dual-input',
        valueA: '0',
        valueB: '1',
      });
      assert.equal(wrong.isCorrect, false, `Expected ${q.id} wrong pair to fail`);
    } else {
      assert.fail(`Unexpected question type ${q.questionType} in ${q.id}`);
    }
  }

  const byId = (list: typeof allQuestions, id: string) => {
    const found = list.find((item) => item.id === id);
    assert.ok(found, `Missing question ${id}`);
    return found;
  };

  // Explicit check: Ex 1 Q1(i)–(ix) exact boolean truth values
  const expectedEx1Booleans: Array<[string, 'Yes' | 'No']> = [
    ['cgbse-g10-math-c14-ex1-q1-1', 'No'],
    ['cgbse-g10-math-c14-ex1-q1-2', 'Yes'],
    ['cgbse-g10-math-c14-ex1-q1-3', 'Yes'],
    ['cgbse-g10-math-c14-ex1-q1-4', 'No'],
    ['cgbse-g10-math-c14-ex1-q1-5', 'No'],
    ['cgbse-g10-math-c14-ex1-q1-6', 'No'],
    ['cgbse-g10-math-c14-ex1-q1-7', 'Yes'],
    ['cgbse-g10-math-c14-ex1-q1-8', 'No'],
    ['cgbse-g10-math-c14-ex1-q1-9', 'Yes'],
  ];
  for (const [id, expectedPrefix] of expectedEx1Booleans) {
    const q = byId(ex1, id);
    assert.equal(q.questionType, 'mcq');
    const correctText = q.options.find((o) => o.id === q.correctOptionId)?.text ?? '';
    assert.equal(
      correctText.startsWith(expectedPrefix),
      true,
      `Expected ${id} to start with ${expectedPrefix}, got "${correctText}"`
    );
  }

  // Explicit check: Ex 1 Q5(iv) = 5
  assert.deepEqual(
    evaluateExerciseQuestion(byId(ex1, 'cgbse-g10-math-c14-ex1-q5-4'), {
      questionType: 'expression',
      answer: '5',
    }),
    { isCorrect: true, answerCorrect: true }
  );

  // Explicit check: Ex 1 Q5(v) = unordered {5, -5}
  for (const [a, b] of [
    ['5', '-5'],
    ['-5', '5'],
  ]) {
    assert.deepEqual(
      evaluateExerciseQuestion(byId(ex1, 'cgbse-g10-math-c14-ex1-q5-5'), {
        questionType: 'dual-input',
        valueA: a,
        valueB: b,
      }),
      { isCorrect: true, fieldACorrect: true, fieldBCorrect: true }
    );
  }

  // Explicit check: Ex 2 Q2(b) = No (x = -1 counterexample over I/R)
  const ex2Q2b = byId(ex2, 'cgbse-g10-math-c14-ex2-q2b');
  assert.equal(ex2Q2b.questionType, 'mcq');
  assert.equal(
    ex2Q2b.options.find((o) => o.id === ex2Q2b.correctOptionId)?.text.startsWith('No'),
    true
  );
  assert.ok(ex2Q2b.explanation.includes('−1'));

  // Explicit check: Ex 2 Q3(i)–(v) exact boolean truth values
  const expectedEx2Q3Booleans: Array<[string, 'Yes' | 'No']> = [
    ['cgbse-g10-math-c14-ex2-q3-1', 'No'],
    ['cgbse-g10-math-c14-ex2-q3-2', 'Yes'],
    ['cgbse-g10-math-c14-ex2-q3-3', 'No'],
    ['cgbse-g10-math-c14-ex2-q3-4', 'Yes'],
    ['cgbse-g10-math-c14-ex2-q3-5', 'No'],
  ];
  for (const [id, expectedPrefix] of expectedEx2Q3Booleans) {
    const q = byId(ex2, id);
    assert.equal(q.questionType, 'mcq');
    const correctText = q.options.find((o) => o.id === q.correctOptionId)?.text ?? '';
    assert.equal(
      correctText.startsWith(expectedPrefix),
      true,
      `Expected ${id} to start with ${expectedPrefix}, got "${correctText}"`
    );
  }

  // Explicit check: Ex 3 Q2 uses a_n (not S_n), Q3 does not say "odd numbers", Q5 proves 4m + 1
  const ex3Q2 = byId(ex3, 'cgbse-g10-math-c14-ex3-q2');
  assert.ok(ex3Q2.questionText.includes('a_n'));
  assert.equal(ex3Q2.questionText.includes('S_n'), false);

  const ex3Q3 = byId(ex3, 'cgbse-g10-math-c14-ex3-q3');
  assert.equal(ex3Q3.questionType, 'mcq');
  assert.equal(ex3Q3.explanation.toLowerCase().includes('odd numbers'), false);
  assert.ok(ex3Q3.explanation.includes('6k'));

  const ex3Q5 = byId(ex3, 'cgbse-g10-math-c14-ex3-q5');
  assert.equal(ex3Q5.questionType, 'mcq');
  assert.ok(ex3Q5.explanation.includes('4m + 1'));
  assert.ok(ex3Q5.explanation.includes('2x(x + 1) + 1'));
});

test('All 48 verified Chapter 15 Surface Area and Volume of Solids questions evaluate accurately via evaluateExerciseQuestion', () => {
  const ex1 = VERIFIED_SOLIDS_EX1_QUESTIONS;
  const ex2 = VERIFIED_SOLIDS_EX2_QUESTIONS;
  const ex3 = VERIFIED_SOLIDS_EX3_QUESTIONS;
  const ex4 = VERIFIED_SOLIDS_EX4_QUESTIONS;
  const ex5 = VERIFIED_SOLIDS_EX5_QUESTIONS;
  assert.equal(ex1.length, 3);
  assert.equal(ex2.length, 16);
  assert.equal(ex3.length, 11);
  assert.equal(ex4.length, 13);
  assert.equal(ex5.length, 5);

  const allQuestions = [...ex1, ...ex2, ...ex3, ...ex4, ...ex5];
  assert.equal(allQuestions.length, 48);

  for (const q of allQuestions) {
    assert.ok(q.steps && q.steps.length >= 2, `Expected step-by-step solution for ${q.id}`);
    if (q.questionType === 'mcq') {
      const correct = evaluateExerciseQuestion(q, {
        questionType: 'mcq',
        selectedOptionId: q.correctOptionId,
      });
      assert.equal(correct.isCorrect, true, `Expected ${q.id} correct option to pass`);
      const wrongOpt = q.options.find((opt) => opt.id !== q.correctOptionId);
      assert.ok(wrongOpt, `Expected distractor option for ${q.id}`);
      const wrong = evaluateExerciseQuestion(q, {
        questionType: 'mcq',
        selectedOptionId: wrongOpt.id,
      });
      assert.equal(wrong.isCorrect, false, `Expected ${q.id} distractor option to fail`);
    } else if (q.questionType === 'expression') {
      const correct = evaluateExerciseQuestion(q, {
        questionType: 'expression',
        answer: q.expectedAnswer,
      });
      assert.equal(correct.isCorrect, true, `Expected ${q.id} (${q.expectedAnswer}) to pass`);
      if (q.alternateExpectedAnswers) {
        for (const alt of q.alternateExpectedAnswers) {
          const altRes = evaluateExerciseQuestion(q, {
            questionType: 'expression',
            answer: alt,
          });
          assert.equal(altRes.isCorrect, true, `Expected ${q.id} alternate (${alt}) to pass`);
        }
      }
      const wrong = evaluateExerciseQuestion(q, {
        questionType: 'expression',
        answer: '999999',
      });
      assert.equal(wrong.isCorrect, false, `Expected ${q.id} wrong answer to fail`);
    } else if (q.questionType === 'dual-input') {
      const correct = evaluateExerciseQuestion(q, {
        questionType: 'dual-input',
        valueA: q.fieldA.expected,
        valueB: q.fieldB.expected,
      });
      assert.equal(correct.isCorrect, true, `Expected ${q.id} expected pair to pass`);
      const wrong = evaluateExerciseQuestion(q, {
        questionType: 'dual-input',
        valueA: '0',
        valueB: '1',
      });
      assert.equal(wrong.isCorrect, false, `Expected ${q.id} wrong pair to fail`);
    } else {
      assert.fail(`Unexpected question type ${q.questionType} in ${q.id}`);
    }
  }

  const byId = (list: typeof allQuestions, id: string) => {
    const found = list.find((item) => item.id === id);
    assert.ok(found, `Missing question ${id}`);
    return found;
  };

  // Explicit check: Ex 2 Q4 accepts 68.75 and ₹68.75, rejects erroneous 64.75
  const ex2Q4 = byId(ex2, 'cgbse-g10-math-c15-ex2-q4');
  assert.deepEqual(
    evaluateExerciseQuestion(ex2Q4, { questionType: 'expression', answer: '68.75' }),
    { isCorrect: true, answerCorrect: true }
  );
  assert.deepEqual(
    evaluateExerciseQuestion(ex2Q4, { questionType: 'expression', answer: '₹68.75' }),
    { isCorrect: true, answerCorrect: true }
  );
  assert.deepEqual(
    evaluateExerciseQuestion(ex2Q4, { questionType: 'expression', answer: '64.75' }),
    { isCorrect: false, answerCorrect: false }
  );

  // Explicit check: Ex 2 Q13 accepts 1/15 and 0.067, rejects 12
  const ex2Q13 = byId(ex2, 'cgbse-g10-math-c15-ex2-q13');
  assert.deepEqual(
    evaluateExerciseQuestion(ex2Q13, { questionType: 'expression', answer: '1/15' }),
    { isCorrect: true, answerCorrect: true }
  );
  assert.deepEqual(
    evaluateExerciseQuestion(ex2Q13, { questionType: 'expression', answer: '0.067' }),
    { isCorrect: true, answerCorrect: true }
  );
  assert.deepEqual(
    evaluateExerciseQuestion(ex2Q13, { questionType: 'expression', answer: '12' }),
    { isCorrect: false, answerCorrect: false }
  );

  // Explicit check: Ex 2 Q16 ordered (15, 35)
  const ex2Q16 = byId(ex2, 'cgbse-g10-math-c15-ex2-q16');
  assert.deepEqual(
    evaluateExerciseQuestion(ex2Q16, { questionType: 'dual-input', valueA: '15', valueB: '35' }),
    { isCorrect: true, fieldACorrect: true, fieldBCorrect: true }
  );
  assert.deepEqual(
    evaluateExerciseQuestion(ex2Q16, { questionType: 'dual-input', valueA: '35', valueB: '15' }),
    { isCorrect: false, fieldACorrect: false, fieldBCorrect: false }
  );

  // Explicit check: Ex 3 Q2 confirms 6√2 cm (opt-b) and rejects 11 cm (opt-a)
  const ex3Q2 = byId(ex3, 'cgbse-g10-math-c15-ex3-q2');
  assert.equal(ex3Q2.questionType, 'mcq');
  assert.equal(
    ex3Q2.options.find((o) => o.id === ex3Q2.correctOptionId)?.text.includes('6√2 cm'),
    true
  );
  assert.deepEqual(
    evaluateExerciseQuestion(ex3Q2, { questionType: 'mcq', selectedOptionId: 'opt-b' }),
    { isCorrect: true, choiceCorrect: true }
  );
  assert.deepEqual(
    evaluateExerciseQuestion(ex3Q2, { questionType: 'mcq', selectedOptionId: 'opt-a' }),
    { isCorrect: false, choiceCorrect: false }
  );

  // Explicit check: Ex 3 Q5 ordered (13, 34320)
  const ex3Q5 = byId(ex3, 'cgbse-g10-math-c15-ex3-q5');
  assert.deepEqual(
    evaluateExerciseQuestion(ex3Q5, { questionType: 'dual-input', valueA: '13', valueB: '34320' }),
    { isCorrect: true, fieldACorrect: true, fieldBCorrect: true }
  );
  assert.deepEqual(
    evaluateExerciseQuestion(ex3Q5, { questionType: 'dual-input', valueA: '34320', valueB: '13' }),
    { isCorrect: false, fieldACorrect: false, fieldBCorrect: false }
  );

  // Explicit check: Ex 4 Q8 accepts 179.67, 539/3, and 179.66
  const ex4Q8 = byId(ex4, 'cgbse-g10-math-c15-ex4-q8');
  for (const val of ['179.67', '539/3', '179.66']) {
    assert.deepEqual(
      evaluateExerciseQuestion(ex4Q8, { questionType: 'expression', answer: val }),
      { isCorrect: true, answerCorrect: true }
    );
  }

  // Explicit check: Ex 5 Q5 = 70.04
  const ex5Q5 = byId(ex5, 'cgbse-g10-math-c15-ex5-q5');
  assert.deepEqual(
    evaluateExerciseQuestion(ex5Q5, { questionType: 'expression', answer: '70.04' }),
    { isCorrect: true, answerCorrect: true }
  );
});

test('All 18 verified Chapter 16 Data Analysis questions evaluate accurately via evaluateExerciseQuestion', () => {
  const ex1 = VERIFIED_DATA_ANALYSIS_EX1_QUESTIONS;
  const ex2 = VERIFIED_DATA_ANALYSIS_EX2_QUESTIONS;
  assert.equal(ex1.length, 13);
  assert.equal(ex2.length, 5);

  const allQuestions = [...ex1, ...ex2];
  assert.equal(allQuestions.length, 18);

  for (const q of allQuestions) {
    assert.ok(q.steps && q.steps.length >= 2, `Expected step-by-step solution for ${q.id}`);
    if (q.questionType === 'mcq') {
      const correct = evaluateExerciseQuestion(q, {
        questionType: 'mcq',
        selectedOptionId: q.correctOptionId,
      });
      assert.equal(correct.isCorrect, true, `Expected ${q.id} correct option to pass`);
      const wrongOpt = q.options.find((opt) => opt.id !== q.correctOptionId);
      assert.ok(wrongOpt, `Expected distractor option for ${q.id}`);
      const wrong = evaluateExerciseQuestion(q, {
        questionType: 'mcq',
        selectedOptionId: wrongOpt.id,
      });
      assert.equal(wrong.isCorrect, false, `Expected ${q.id} distractor option to fail`);
    } else if (q.questionType === 'expression') {
      const correct = evaluateExerciseQuestion(q, {
        questionType: 'expression',
        answer: q.expectedAnswer,
      });
      assert.equal(correct.isCorrect, true, `Expected ${q.id} (${q.expectedAnswer}) to pass`);
      if (q.alternateExpectedAnswers) {
        for (const alt of q.alternateExpectedAnswers) {
          const altRes = evaluateExerciseQuestion(q, {
            questionType: 'expression',
            answer: alt,
          });
          assert.equal(altRes.isCorrect, true, `Expected ${q.id} alternate (${alt}) to pass`);
        }
      }
      const wrong = evaluateExerciseQuestion(q, {
        questionType: 'expression',
        answer: '999999',
      });
      assert.equal(wrong.isCorrect, false, `Expected ${q.id} wrong answer to fail`);
    } else {
      assert.fail(`Unexpected question type ${q.questionType} in ${q.id}`);
    }
  }

  const byId = (list: typeof allQuestions, id: string) => {
    const found = list.find((item) => item.id === id);
    assert.ok(found, `Missing question ${id}`);
    return found;
  };

  // Explicit check: Ex 1 Q1(i) = Mode
  const q1i = byId(ex1, 'cgbse-g10-math-c16-ex1-q1-1');
  assert.equal(q1i.questionType, 'mcq');
  assert.equal(q1i.options.find((o) => o.id === q1i.correctOptionId)?.text, 'Mode');

  // Explicit check: Ex 1 Q1(v) = None of these (guide error fix)
  const q1v = byId(ex1, 'cgbse-g10-math-c16-ex1-q1-5');
  assert.equal(q1v.questionType, 'mcq');
  assert.equal(q1v.options.find((o) => o.id === q1v.correctOptionId)?.text, 'None of these');

  // Explicit check: Ex 1 Q2 = 278.47
  assert.deepEqual(
    evaluateExerciseQuestion(byId(ex1, 'cgbse-g10-math-c16-ex1-q2'), {
      questionType: 'expression',
      answer: '278.47',
    }),
    { isCorrect: true, answerCorrect: true }
  );

  // Explicit check: Ex 1 Q4 accepts 29.2 and 29.20
  const ex1Q4 = byId(ex1, 'cgbse-g10-math-c16-ex1-q4');
  for (const val of ['29.2', '29.20', '₹29.20']) {
    assert.deepEqual(
      evaluateExerciseQuestion(ex1Q4, { questionType: 'expression', answer: val }),
      { isCorrect: true, answerCorrect: true }
    );
  }

  // Explicit check: Ex 1 Q6 = 35.75, Q7 = 1269
  assert.deepEqual(
    evaluateExerciseQuestion(byId(ex1, 'cgbse-g10-math-c16-ex1-q6'), {
      questionType: 'expression',
      answer: '35.75',
    }),
    { isCorrect: true, answerCorrect: true }
  );
  assert.deepEqual(
    evaluateExerciseQuestion(byId(ex1, 'cgbse-g10-math-c16-ex1-q7'), {
      questionType: 'expression',
      answer: '1269',
    }),
    { isCorrect: true, answerCorrect: true }
  );

  // Explicit check: Ex 2 Q2 accepts 136.67, 410/3, and 136.66
  const ex2Q2 = byId(ex2, 'cgbse-g10-math-c16-ex2-q2');
  for (const val of ['136.67', '410/3', '136.66']) {
    assert.deepEqual(
      evaluateExerciseQuestion(ex2Q2, { questionType: 'expression', answer: val }),
      { isCorrect: true, answerCorrect: true }
    );
  }

  // Explicit check: Ex 2 Q3 accepts 69.43, 486/7, and 69.42, and uses 45–55% (not 45–5%)
  const ex2Q3 = byId(ex2, 'cgbse-g10-math-c16-ex2-q3');
  assert.equal(ex2Q3.questionType, 'expression');
  for (const val of ['69.43', '486/7', '69.42']) {
    assert.deepEqual(
      evaluateExerciseQuestion(ex2Q3, { questionType: 'expression', answer: val }),
      { isCorrect: true, answerCorrect: true }
    );
  }
  assert.ok(ex2Q3.solutionWorking?.includes('45–55%'));
  assert.equal(ex2Q3.solutionWorking?.includes('45–5%'), false);

  // Explicit check: Ex 2 Q4 accepts 35.375, 35.38, and 35.37
  const ex2Q4 = byId(ex2, 'cgbse-g10-math-c16-ex2-q4');
  for (const val of ['35.375', '35.38', '35.37', '283/8']) {
    assert.deepEqual(
      evaluateExerciseQuestion(ex2Q4, { questionType: 'expression', answer: val }),
      { isCorrect: true, answerCorrect: true }
    );
  }

  // Explicit check: Ex 2 Q5 accepts 31.56 and 31.5625
  const ex2Q5 = byId(ex2, 'cgbse-g10-math-c16-ex2-q5');
  for (const val of ['31.56', '31.5625', '505/16']) {
    assert.deepEqual(
      evaluateExerciseQuestion(ex2Q5, { questionType: 'expression', answer: val }),
      { isCorrect: true, answerCorrect: true }
    );
  }
});
