import test from 'node:test';
import assert from 'node:assert/strict';
import {
  clearChapterModuleCache,
  getChapterStudyMode,
  getRegisteredChapterIds,
  hasChapterModule,
  loadChapterModule,
} from './registry';

test('lazy chapter registry loads CGBSE Class 10 Polynomials module asynchronously and caches it', async () => {
  clearChapterModuleCache();

  assert.equal(hasChapterModule('cgbse-g10-math-c1', 'cgbse'), true);
  assert.equal(getChapterStudyMode('cgbse-g10-math-c1', 'cgbse'), 'exercises');

  const first = await loadChapterModule('cgbse-g10-math-c1', 'cgbse');
  assert.ok(first);
  assert.equal(first.mode, 'exercises');
  assert.equal(first.chapterId, 'cgbse-g10-math-c1');
  assert.equal(first.exercises.length, 4);
  assert.equal(first.exercises[0].isReady, true);
  assert.equal(first.exercises[0].questionCount, 12);
  assert.equal(first.exercises[1].isReady, true);
  assert.equal(first.exercises[1].questionCount, 17);
  assert.equal(first.exercises[2].isReady, true);
  assert.equal(first.exercises[2].questionCount, 12);
  assert.equal(first.exercises[3].isReady, true);
  assert.equal(first.exercises[3].questionCount, 10);
  assert.equal(first.exercises.every((ex) => ex.isReady), true);

  const second = await loadChapterModule('cgbse-g10-math-c1', 'cgbse');
  assert.strictEqual(first, second);
});

test('lazy chapter registry loads CGBSE Class 10 Linear Equations (Ch. 2) module asynchronously', async () => {
  clearChapterModuleCache();

  assert.equal(hasChapterModule('cgbse-g10-math-c2', 'cgbse'), true);
  assert.equal(getChapterStudyMode('cgbse-g10-math-c2', 'cgbse'), 'exercises');

  const mod = await loadChapterModule('cgbse-g10-math-c2', 'cgbse');
  assert.ok(mod);
  assert.equal(mod.mode, 'exercises');
  assert.equal(mod.chapterId, 'cgbse-g10-math-c2');
  assert.equal(mod.storageKeyPrefix, 'nieve_cgbse_g10_math_linear_eq_questions_');
  assert.equal(mod.exercises.length, 3);
  assert.equal(mod.exercises[0].id, 'cgbse-g10-math-c2-ex1');
  assert.equal(mod.exercises[0].isReady, true);
  assert.equal(mod.exercises[0].questionCount, 9);
  assert.equal(mod.exercises[1].id, 'cgbse-g10-math-c2-ex2');
  assert.equal(mod.exercises[1].isReady, true);
  assert.equal(mod.exercises[1].questionCount, 28);
  assert.equal(mod.exercises[2].id, 'cgbse-g10-math-c2-ex3');
  assert.equal(mod.exercises[2].isReady, true);
  assert.equal(mod.exercises[2].questionCount, 16);
  assert.equal(mod.exercises.every((ex) => ex.isReady), true);
  assert.equal(mod.verifiedQuestionsByExerciseId['cgbse-g10-math-c2-ex1']?.length, 9);
  assert.equal(mod.verifiedQuestionsByExerciseId['cgbse-g10-math-c2-ex2']?.length, 28);
  assert.equal(mod.verifiedQuestionsByExerciseId['cgbse-g10-math-c2-ex3']?.length, 16);
});

test('lazy chapter registry loads CGBSE Class 10 Quadratic Equations (Ch. 3) module asynchronously', async () => {
  clearChapterModuleCache();

  assert.equal(hasChapterModule('cgbse-g10-math-c3', 'cgbse'), true);
  assert.equal(getChapterStudyMode('cgbse-g10-math-c3', 'cgbse'), 'exercises');

  const mod = await loadChapterModule('cgbse-g10-math-c3', 'cgbse');
  assert.ok(mod);
  assert.equal(mod.mode, 'exercises');
  assert.equal(mod.chapterId, 'cgbse-g10-math-c3');
  assert.equal(mod.storageKeyPrefix, 'nieve_cgbse_g10_math_quadratic_eq_questions_');
  assert.equal(mod.exercises.length, 5);
  assert.equal(mod.exercises[0].id, 'cgbse-g10-math-c3-ex1');
  assert.equal(mod.exercises[0].isReady, true);
  assert.equal(mod.exercises[0].questionCount, 10);
  assert.equal(mod.exercises[1].id, 'cgbse-g10-math-c3-ex2');
  assert.equal(mod.exercises[1].isReady, true);
  assert.equal(mod.exercises[1].questionCount, 21);
  assert.equal(mod.exercises[2].id, 'cgbse-g10-math-c3-ex3');
  assert.equal(mod.exercises[2].isReady, true);
  assert.equal(mod.exercises[2].questionCount, 17);
  assert.equal(mod.exercises[3].id, 'cgbse-g10-math-c3-ex4');
  assert.equal(mod.exercises[3].isReady, true);
  assert.equal(mod.exercises[3].questionCount, 25);
  assert.equal(mod.exercises[4].id, 'cgbse-g10-math-c3-ex5');
  assert.equal(mod.exercises[4].isReady, true);
  assert.equal(mod.exercises[4].questionCount, 19);
  assert.equal(mod.exercises.every((ex) => ex.isReady), true);
  assert.equal(mod.verifiedQuestionsByExerciseId['cgbse-g10-math-c3-ex1']?.length, 10);
  assert.equal(mod.verifiedQuestionsByExerciseId['cgbse-g10-math-c3-ex2']?.length, 21);
  assert.equal(mod.verifiedQuestionsByExerciseId['cgbse-g10-math-c3-ex3']?.length, 17);
  assert.equal(mod.verifiedQuestionsByExerciseId['cgbse-g10-math-c3-ex4']?.length, 25);
  assert.equal(mod.verifiedQuestionsByExerciseId['cgbse-g10-math-c3-ex5']?.length, 19);
});

test('lazy chapter registry loads CGBSE Class 10 Arithmetic Progression (Ch. 4) module asynchronously', async () => {
  clearChapterModuleCache();

  assert.equal(hasChapterModule('cgbse-g10-math-c4', 'cgbse'), true);
  assert.equal(getChapterStudyMode('cgbse-g10-math-c4', 'cgbse'), 'exercises');

  const mod = await loadChapterModule('cgbse-g10-math-c4', 'cgbse');
  assert.ok(mod);
  assert.equal(mod.mode, 'exercises');
  assert.equal(mod.chapterId, 'cgbse-g10-math-c4');
  assert.equal(mod.storageKeyPrefix, 'nieve_cgbse_g10_math_arithmetic_prog_questions_');
  assert.equal(mod.exercises.length, 3);
  assert.equal(mod.exercises[0].id, 'cgbse-g10-math-c4-ex1');
  assert.equal(mod.exercises[0].isReady, true);
  assert.equal(mod.exercises[0].questionCount, 26);
  assert.equal(mod.exercises[1].id, 'cgbse-g10-math-c4-ex2');
  assert.equal(mod.exercises[1].isReady, true);
  assert.equal(mod.exercises[1].questionCount, 8);
  assert.equal(mod.exercises[2].id, 'cgbse-g10-math-c4-ex3');
  assert.equal(mod.exercises[2].isReady, true);
  assert.equal(mod.exercises[2].questionCount, 25);
  assert.equal(mod.exercises.every((ex) => ex.isReady), true);
  assert.equal(mod.exercises.filter((ex) => ex.isReady).length, 3);
  assert.equal(mod.verifiedQuestionsByExerciseId['cgbse-g10-math-c4-ex1']?.length, 26);
  assert.equal(mod.verifiedQuestionsByExerciseId['cgbse-g10-math-c4-ex2']?.length, 8);
  assert.equal(mod.verifiedQuestionsByExerciseId['cgbse-g10-math-c4-ex3']?.length, 25);
});

test('lazy chapter registry loads CGBSE Class 10 Ratio and Proportion (Ch. 5) module asynchronously', async () => {
  clearChapterModuleCache();

  assert.equal(hasChapterModule('cgbse-g10-math-c5', 'cgbse'), true);
  assert.equal(getChapterStudyMode('cgbse-g10-math-c5', 'cgbse'), 'exercises');

  const mod = await loadChapterModule('cgbse-g10-math-c5', 'cgbse');
  assert.ok(mod);
  assert.equal(mod.mode, 'exercises');
  assert.equal(mod.chapterId, 'cgbse-g10-math-c5');
  assert.equal(mod.storageKeyPrefix, 'nieve_cgbse_g10_math_ratio_prop_questions_');
  assert.equal(mod.exercises.length, 3);
  assert.equal(mod.exercises[0].id, 'cgbse-g10-math-c5-ex1');
  assert.equal(mod.exercises[0].isReady, true);
  assert.equal(mod.exercises[0].questionCount, 6);
  assert.equal(mod.exercises[1].id, 'cgbse-g10-math-c5-ex2');
  assert.equal(mod.exercises[1].isReady, true);
  assert.equal(mod.exercises[1].questionCount, 5);
  assert.equal(mod.exercises[2].id, 'cgbse-g10-math-c5-ex3');
  assert.equal(mod.exercises[2].isReady, true);
  assert.equal(mod.exercises[2].questionCount, 19);
  assert.equal(mod.exercises.every((ex) => ex.isReady), true);
  assert.equal(mod.exercises.filter((ex) => ex.isReady).length, 3);
  assert.equal(mod.verifiedQuestionsByExerciseId['cgbse-g10-math-c5-ex1']?.length, 6);
  assert.equal(mod.verifiedQuestionsByExerciseId['cgbse-g10-math-c5-ex2']?.length, 5);
  assert.equal(mod.verifiedQuestionsByExerciseId['cgbse-g10-math-c5-ex3']?.length, 19);
});

test('lazy chapter registry loads CGBSE Class 10 Coordinate Geometry (Ch. 6) module asynchronously', async () => {
  clearChapterModuleCache();

  assert.equal(hasChapterModule('cgbse-g10-math-c6', 'cgbse'), true);
  assert.equal(getChapterStudyMode('cgbse-g10-math-c6', 'cgbse'), 'exercises');

  const mod = await loadChapterModule('cgbse-g10-math-c6', 'cgbse');
  assert.ok(mod);
  assert.equal(mod.mode, 'exercises');
  assert.equal(mod.chapterId, 'cgbse-g10-math-c6');
  assert.equal(mod.storageKeyPrefix, 'nieve_cgbse_g10_math_coord_geom_questions_');
  assert.equal(mod.exercises.length, 3);
  assert.equal(mod.exercises[0].id, 'cgbse-g10-math-c6-ex1');
  assert.equal(mod.exercises[0].isReady, true);
  assert.equal(mod.exercises[0].questionCount, 16);
  assert.equal(mod.exercises[1].id, 'cgbse-g10-math-c6-ex2');
  assert.equal(mod.exercises[1].isReady, true);
  assert.equal(mod.exercises[1].questionCount, 6);
  assert.equal(mod.exercises[2].id, 'cgbse-g10-math-c6-ex3');
  assert.equal(mod.exercises[2].isReady, true);
  assert.equal(mod.exercises[2].questionCount, 14);
  assert.equal(mod.exercises.every((ex) => ex.isReady), true);
  assert.equal(mod.exercises.filter((ex) => ex.isReady).length, 3);
  assert.equal(mod.verifiedQuestionsByExerciseId['cgbse-g10-math-c6-ex1']?.length, 16);
  assert.equal(mod.verifiedQuestionsByExerciseId['cgbse-g10-math-c6-ex2']?.length, 6);
  assert.equal(mod.verifiedQuestionsByExerciseId['cgbse-g10-math-c6-ex3']?.length, 14);
});

test('lazy chapter registry loads CGBSE Class 10 Graphs (Ch. 7) module asynchronously', async () => {
  clearChapterModuleCache();

  assert.equal(hasChapterModule('cgbse-g10-math-c7', 'cgbse'), true);
  assert.equal(getChapterStudyMode('cgbse-g10-math-c7', 'cgbse'), 'exercises');

  const mod = await loadChapterModule('cgbse-g10-math-c7', 'cgbse');
  assert.ok(mod);
  assert.equal(mod.mode, 'exercises');
  assert.equal(mod.chapterId, 'cgbse-g10-math-c7');
  assert.equal(mod.storageKeyPrefix, 'nieve_cgbse_g10_math_graphs_questions_');
  assert.equal(mod.exercises.length, 1);
  assert.equal(mod.exercises[0].id, 'cgbse-g10-math-c7-ex1');
  assert.equal(mod.exercises[0].isReady, true);
  assert.equal(mod.exercises[0].questionCount, 12);
  assert.equal(mod.exercises.every((ex) => ex.isReady), true);
  assert.equal(mod.verifiedQuestionsByExerciseId['cgbse-g10-math-c7-ex1']?.length, 12);
});

test('lazy chapter registry loads CGBSE Class 10 Banking and Taxation (Ch. 8) module asynchronously', async () => {
  clearChapterModuleCache();

  assert.equal(hasChapterModule('cgbse-g10-math-c8', 'cgbse'), true);
  assert.equal(getChapterStudyMode('cgbse-g10-math-c8', 'cgbse'), 'exercises');

  const mod = await loadChapterModule('cgbse-g10-math-c8', 'cgbse');
  assert.ok(mod);
  assert.equal(mod.mode, 'exercises');
  assert.equal(mod.chapterId, 'cgbse-g10-math-c8');
  assert.equal(mod.storageKeyPrefix, 'nieve_cgbse_g10_math_banking_tax_questions_');
  assert.equal(mod.exercises.length, 2);
  assert.equal(mod.exercises[0].id, 'cgbse-g10-math-c8-ex1');
  assert.equal(mod.exercises[0].isReady, true);
  assert.equal(mod.exercises[0].questionCount, 12);
  assert.equal(mod.exercises[1].id, 'cgbse-g10-math-c8-ex2');
  assert.equal(mod.exercises[1].isReady, true);
  assert.equal(mod.exercises[1].questionCount, 7);
  assert.equal(mod.exercises.every((ex) => ex.isReady), true);
  assert.equal(mod.exercises.filter((ex) => ex.isReady).length, 2);
  assert.equal(mod.verifiedQuestionsByExerciseId['cgbse-g10-math-c8-ex1']?.length, 12);
  assert.equal(mod.verifiedQuestionsByExerciseId['cgbse-g10-math-c8-ex2']?.length, 7);
});

test('lazy chapter registry loads CGBSE Class 10 Trigonometric Equations and Identities (Ch. 9) module asynchronously', async () => {
  clearChapterModuleCache();

  assert.equal(hasChapterModule('cgbse-g10-math-c9', 'cgbse'), true);
  assert.equal(getChapterStudyMode('cgbse-g10-math-c9', 'cgbse'), 'exercises');

  const mod = await loadChapterModule('cgbse-g10-math-c9', 'cgbse');
  assert.ok(mod);
  assert.equal(mod.mode, 'exercises');
  assert.equal(mod.chapterId, 'cgbse-g10-math-c9');
  assert.equal(mod.storageKeyPrefix, 'nieve_cgbse_g10_math_trigo_questions_');
  assert.equal(mod.exercises.length, 3);
  assert.equal(mod.exercises[0].id, 'cgbse-g10-math-c9-ex1');
  assert.equal(mod.exercises[0].isReady, true);
  assert.equal(mod.exercises[0].questionCount, 11);
  assert.equal(mod.exercises[1].id, 'cgbse-g10-math-c9-ex2');
  assert.equal(mod.exercises[1].isReady, true);
  assert.equal(mod.exercises[1].questionCount, 5);
  assert.equal(mod.exercises[2].id, 'cgbse-g10-math-c9-ex3');
  assert.equal(mod.exercises[2].isReady, true);
  assert.equal(mod.exercises[2].questionCount, 22);
  assert.equal(mod.exercises.every((ex) => ex.isReady), true);
  assert.equal(mod.exercises.filter((ex) => ex.isReady).length, 3);
  assert.equal(mod.verifiedQuestionsByExerciseId['cgbse-g10-math-c9-ex1']?.length, 11);
  assert.equal(mod.verifiedQuestionsByExerciseId['cgbse-g10-math-c9-ex2']?.length, 5);
  assert.equal(mod.verifiedQuestionsByExerciseId['cgbse-g10-math-c9-ex3']?.length, 22);
});

test('lazy chapter registry loads CGBSE Class 10 Height and Distance (Ch. 10) module asynchronously', async () => {
  clearChapterModuleCache();

  assert.equal(hasChapterModule('cgbse-g10-math-c10', 'cgbse'), true);
  assert.equal(getChapterStudyMode('cgbse-g10-math-c10', 'cgbse'), 'exercises');

  const mod = await loadChapterModule('cgbse-g10-math-c10', 'cgbse');
  assert.ok(mod);
  assert.equal(mod.mode, 'exercises');
  assert.equal(mod.chapterId, 'cgbse-g10-math-c10');
  assert.equal(mod.storageKeyPrefix, 'nieve_cgbse_g10_math_height_dist_questions_');
  assert.equal(mod.exercises.length, 1);
  assert.equal(mod.exercises[0].id, 'cgbse-g10-math-c10-ex1');
  assert.equal(mod.exercises[0].isReady, true);
  assert.equal(mod.exercises[0].questionCount, 11);
  assert.equal(mod.exercises.every((ex) => ex.isReady), true);
  assert.equal(mod.exercises.filter((ex) => ex.isReady).length, 1);
  assert.equal(mod.verifiedQuestionsByExerciseId['cgbse-g10-math-c10-ex1']?.length, 11);
});

test('lazy chapter registry loads CGBSE Class 10 Similarity in Geometrical Shapes (Ch. 11) module asynchronously', async () => {
  clearChapterModuleCache();

  assert.equal(hasChapterModule('cgbse-g10-math-c11', 'cgbse'), true);
  assert.equal(getChapterStudyMode('cgbse-g10-math-c11', 'cgbse'), 'exercises');

  const mod = await loadChapterModule('cgbse-g10-math-c11', 'cgbse');
  assert.ok(mod);
  assert.equal(mod.mode, 'exercises');
  assert.equal(mod.chapterId, 'cgbse-g10-math-c11');
  assert.equal(mod.storageKeyPrefix, 'nieve_cgbse_g10_math_similarity_questions_');
  assert.equal(mod.exercises.length, 5);
  assert.equal(mod.exercises[0].id, 'cgbse-g10-math-c11-ex1');
  assert.equal(mod.exercises[0].isReady, true);
  assert.equal(mod.exercises[0].questionCount, 3);
  assert.equal(mod.exercises[1].id, 'cgbse-g10-math-c11-ex2');
  assert.equal(mod.exercises[1].isReady, true);
  assert.equal(mod.exercises[1].questionCount, 10);
  assert.equal(mod.exercises[2].id, 'cgbse-g10-math-c11-ex3');
  assert.equal(mod.exercises[2].isReady, true);
  assert.equal(mod.exercises[2].questionCount, 10);
  assert.equal(mod.exercises[3].id, 'cgbse-g10-math-c11-ex4');
  assert.equal(mod.exercises[3].isReady, true);
  assert.equal(mod.exercises[3].questionCount, 9);
  assert.equal(mod.exercises[4].id, 'cgbse-g10-math-c11-ex5');
  assert.equal(mod.exercises[4].isReady, true);
  assert.equal(mod.exercises[4].questionCount, 10);
  assert.equal(mod.exercises.every((ex) => ex.isReady), true);
  assert.equal(mod.exercises.filter((ex) => ex.isReady).length, 5);
  assert.equal(mod.verifiedQuestionsByExerciseId['cgbse-g10-math-c11-ex1']?.length, 3);
  assert.equal(mod.verifiedQuestionsByExerciseId['cgbse-g10-math-c11-ex2']?.length, 10);
  assert.equal(mod.verifiedQuestionsByExerciseId['cgbse-g10-math-c11-ex3']?.length, 10);
  assert.equal(mod.verifiedQuestionsByExerciseId['cgbse-g10-math-c11-ex4']?.length, 9);
  assert.equal(mod.verifiedQuestionsByExerciseId['cgbse-g10-math-c11-ex5']?.length, 10);
});

test('lazy chapter registry loads CGBSE Class 10 Circle and Tangents (Ch. 12) module asynchronously', async () => {
  clearChapterModuleCache();

  assert.equal(hasChapterModule('cgbse-g10-math-c12', 'cgbse'), true);
  assert.equal(getChapterStudyMode('cgbse-g10-math-c12', 'cgbse'), 'exercises');

  const mod = await loadChapterModule('cgbse-g10-math-c12', 'cgbse');
  assert.ok(mod);
  assert.equal(mod.mode, 'exercises');
  assert.equal(mod.chapterId, 'cgbse-g10-math-c12');
  assert.equal(mod.storageKeyPrefix, 'nieve_cgbse_g10_math_circles_questions_');
  assert.equal(mod.exercises.length, 5);
  assert.equal(mod.exercises[0].id, 'cgbse-g10-math-c12-ex1');
  assert.equal(mod.exercises[0].isReady, true);
  assert.equal(mod.exercises[0].questionCount, 8);
  assert.equal(mod.exercises[1].id, 'cgbse-g10-math-c12-ex2');
  assert.equal(mod.exercises[1].isReady, true);
  assert.equal(mod.exercises[1].questionCount, 5);
  assert.equal(mod.exercises[2].id, 'cgbse-g10-math-c12-ex3');
  assert.equal(mod.exercises[2].isReady, true);
  assert.equal(mod.exercises[2].questionCount, 8);
  assert.equal(mod.exercises[3].id, 'cgbse-g10-math-c12-ex4');
  assert.equal(mod.exercises[3].isReady, true);
  assert.equal(mod.exercises[3].questionCount, 9);
  assert.equal(mod.exercises[4].id, 'cgbse-g10-math-c12-ex5');
  assert.equal(mod.exercises[4].isReady, true);
  assert.equal(mod.exercises[4].questionCount, 6);
  assert.equal(mod.exercises.every((ex) => ex.isReady), true);
  assert.equal(mod.exercises.filter((ex) => ex.isReady).length, 5);
  assert.equal(mod.verifiedQuestionsByExerciseId['cgbse-g10-math-c12-ex1']?.length, 8);
  assert.equal(mod.verifiedQuestionsByExerciseId['cgbse-g10-math-c12-ex2']?.length, 5);
  assert.equal(mod.verifiedQuestionsByExerciseId['cgbse-g10-math-c12-ex3']?.length, 8);
  assert.equal(mod.verifiedQuestionsByExerciseId['cgbse-g10-math-c12-ex4']?.length, 9);
  assert.equal(mod.verifiedQuestionsByExerciseId['cgbse-g10-math-c12-ex5']?.length, 6);
});

test('lazy chapter registry loads CGBSE Class 10 Geometrical Constructions (Ch. 13) module asynchronously', async () => {
  clearChapterModuleCache();

  assert.equal(hasChapterModule('cgbse-g10-math-c13', 'cgbse'), true);
  assert.equal(getChapterStudyMode('cgbse-g10-math-c13', 'cgbse'), 'exercises');

  const mod = await loadChapterModule('cgbse-g10-math-c13', 'cgbse');
  assert.ok(mod);
  assert.equal(mod.mode, 'exercises');
  assert.equal(mod.chapterId, 'cgbse-g10-math-c13');
  assert.equal(mod.storageKeyPrefix, 'nieve_cgbse_g10_math_constructions_questions_');
  assert.equal(mod.exercises.length, 3);
  assert.equal(mod.exercises[0].id, 'cgbse-g10-math-c13-ex1');
  assert.equal(mod.exercises[0].isReady, true);
  assert.equal(mod.exercises[0].questionCount, 6);
  assert.equal(mod.exercises[1].id, 'cgbse-g10-math-c13-ex2');
  assert.equal(mod.exercises[1].isReady, true);
  assert.equal(mod.exercises[1].questionCount, 4);
  assert.equal(mod.exercises[2].id, 'cgbse-g10-math-c13-ex3');
  assert.equal(mod.exercises[2].isReady, true);
  assert.equal(mod.exercises[2].questionCount, 12);
  assert.equal(mod.exercises.every((ex) => ex.isReady), true);
  assert.equal(mod.exercises.filter((ex) => ex.isReady).length, 3);
  assert.equal(mod.verifiedQuestionsByExerciseId['cgbse-g10-math-c13-ex1']?.length, 6);
  assert.equal(mod.verifiedQuestionsByExerciseId['cgbse-g10-math-c13-ex2']?.length, 4);
  assert.equal(mod.verifiedQuestionsByExerciseId['cgbse-g10-math-c13-ex3']?.length, 12);
});

test('lazy chapter registry loads CGBSE Class 10 Proof of Mathematical Statements (Ch. 14) module asynchronously', async () => {
  clearChapterModuleCache();

  assert.equal(hasChapterModule('cgbse-g10-math-c14', 'cgbse'), true);
  assert.equal(getChapterStudyMode('cgbse-g10-math-c14', 'cgbse'), 'exercises');

  const mod = await loadChapterModule('cgbse-g10-math-c14', 'cgbse');
  assert.ok(mod);
  assert.equal(mod.mode, 'exercises');
  assert.equal(mod.chapterId, 'cgbse-g10-math-c14');
  assert.equal(mod.storageKeyPrefix, 'nieve_cgbse_g10_math_proofs_questions_');
  assert.equal(mod.exercises.length, 3);
  assert.equal(mod.exercises[0].id, 'cgbse-g10-math-c14-ex1');
  assert.equal(mod.exercises[0].isReady, true);
  assert.equal(mod.exercises[0].questionCount, 15);
  assert.equal(mod.exercises[1].id, 'cgbse-g10-math-c14-ex2');
  assert.equal(mod.exercises[1].isReady, true);
  assert.equal(mod.exercises[1].questionCount, 12);
  assert.equal(mod.exercises[2].id, 'cgbse-g10-math-c14-ex3');
  assert.equal(mod.exercises[2].isReady, true);
  assert.equal(mod.exercises[2].questionCount, 5);
  assert.equal(mod.exercises.every((ex) => ex.isReady), true);
  assert.equal(mod.exercises.filter((ex) => ex.isReady).length, 3);
  assert.equal(mod.verifiedQuestionsByExerciseId['cgbse-g10-math-c14-ex1']?.length, 15);
  assert.equal(mod.verifiedQuestionsByExerciseId['cgbse-g10-math-c14-ex2']?.length, 12);
  assert.equal(mod.verifiedQuestionsByExerciseId['cgbse-g10-math-c14-ex3']?.length, 5);
});

test('lazy chapter registry loads CGBSE Class 10 Surface Area and Volume of Solids (Ch. 15) module asynchronously', async () => {
  clearChapterModuleCache();

  assert.equal(hasChapterModule('cgbse-g10-math-c15', 'cgbse'), true);
  assert.equal(getChapterStudyMode('cgbse-g10-math-c15', 'cgbse'), 'exercises');

  const mod = await loadChapterModule('cgbse-g10-math-c15', 'cgbse');
  assert.ok(mod);
  assert.equal(mod.mode, 'exercises');
  assert.equal(mod.chapterId, 'cgbse-g10-math-c15');
  assert.equal(mod.storageKeyPrefix, 'nieve_cgbse_g10_math_solids_questions_');
  assert.equal(mod.exercises.length, 5);
  assert.equal(mod.exercises[0].id, 'cgbse-g10-math-c15-ex1');
  assert.equal(mod.exercises[0].isReady, true);
  assert.equal(mod.exercises[0].questionCount, 3);
  assert.equal(mod.exercises[1].id, 'cgbse-g10-math-c15-ex2');
  assert.equal(mod.exercises[1].isReady, true);
  assert.equal(mod.exercises[1].questionCount, 16);
  assert.equal(mod.exercises[2].id, 'cgbse-g10-math-c15-ex3');
  assert.equal(mod.exercises[2].isReady, true);
  assert.equal(mod.exercises[2].questionCount, 11);
  assert.equal(mod.exercises[3].id, 'cgbse-g10-math-c15-ex4');
  assert.equal(mod.exercises[3].isReady, true);
  assert.equal(mod.exercises[3].questionCount, 13);
  assert.equal(mod.exercises[4].id, 'cgbse-g10-math-c15-ex5');
  assert.equal(mod.exercises[4].isReady, true);
  assert.equal(mod.exercises[4].questionCount, 5);
  assert.equal(mod.exercises.every((ex) => ex.isReady), true);
  assert.equal(mod.exercises.filter((ex) => ex.isReady).length, 5);
  assert.equal(mod.verifiedQuestionsByExerciseId['cgbse-g10-math-c15-ex1']?.length, 3);
  assert.equal(mod.verifiedQuestionsByExerciseId['cgbse-g10-math-c15-ex2']?.length, 16);
  assert.equal(mod.verifiedQuestionsByExerciseId['cgbse-g10-math-c15-ex3']?.length, 11);
  assert.equal(mod.verifiedQuestionsByExerciseId['cgbse-g10-math-c15-ex4']?.length, 13);
  assert.equal(mod.verifiedQuestionsByExerciseId['cgbse-g10-math-c15-ex5']?.length, 5);
});

test('lazy chapter registry loads CGBSE Class 10 Data Analysis (Ch. 16) module asynchronously', async () => {
  clearChapterModuleCache();

  assert.equal(hasChapterModule('cgbse-g10-math-c16', 'cgbse'), true);
  assert.equal(getChapterStudyMode('cgbse-g10-math-c16', 'cgbse'), 'exercises');

  const mod = await loadChapterModule('cgbse-g10-math-c16', 'cgbse');
  assert.ok(mod);
  assert.equal(mod.mode, 'exercises');
  assert.equal(mod.chapterId, 'cgbse-g10-math-c16');
  assert.equal(mod.storageKeyPrefix, 'nieve_cgbse_g10_math_data_analysis_questions_');
  assert.equal(mod.exercises.length, 2);
  assert.equal(mod.exercises[0].id, 'cgbse-g10-math-c16-ex1');
  assert.equal(mod.exercises[0].isReady, true);
  assert.equal(mod.exercises[0].questionCount, 13);
  assert.equal(mod.exercises[1].id, 'cgbse-g10-math-c16-ex2');
  assert.equal(mod.exercises[1].isReady, true);
  assert.equal(mod.exercises[1].questionCount, 5);
  assert.equal(mod.exercises.every((ex) => ex.isReady), true);
  assert.equal(mod.exercises.filter((ex) => ex.isReady).length, 2);
  assert.equal(mod.verifiedQuestionsByExerciseId['cgbse-g10-math-c16-ex1']?.length, 13);
  assert.equal(mod.verifiedQuestionsByExerciseId['cgbse-g10-math-c16-ex2']?.length, 5);
});

test('lazy chapter registry loads CGBSE Class 10 Hindi Chapter 1 textbook-qa module', async () => {
  clearChapterModuleCache();

  assert.equal(hasChapterModule('cgbse-g10-hin-c1', 'cgbse'), true);
  assert.equal(getChapterStudyMode('cgbse-g10-hin-c1', 'cgbse'), 'textbook-qa');

  const mod = await loadChapterModule('cgbse-g10-hin-c1', 'cgbse');
  assert.ok(mod);
  assert.equal(mod.mode, 'textbook-qa');
  assert.equal(mod.chapterId, 'cgbse-g10-hin-c1');
  assert.equal(mod.content.sections.length, 4);
  assert.equal(mod.content.sections[0].questions.length, 7);
  assert.equal(mod.content.sections[1].questions.length, 0);
});

test('lazy chapter registry strictly isolates CBSE from CGBSE modules and returns null for unbuilt chapters', async () => {
  clearChapterModuleCache();

  assert.deepEqual(getRegisteredChapterIds('cbse'), []);
  assert.equal(hasChapterModule('cgbse-g10-math-c1', 'cbse'), false);
  assert.equal(hasChapterModule('cgbse-g10-math-c2', 'cbse'), false);
  assert.equal(hasChapterModule('cgbse-g10-math-c3', 'cbse'), false);
  assert.equal(hasChapterModule('cgbse-g10-math-c4', 'cbse'), false);
  assert.equal(hasChapterModule('cgbse-g10-math-c5', 'cbse'), false);
  assert.equal(hasChapterModule('cgbse-g10-math-c6', 'cbse'), false);
  assert.equal(hasChapterModule('cgbse-g10-math-c7', 'cbse'), false);
  assert.equal(hasChapterModule('cgbse-g10-math-c8', 'cbse'), false);
  assert.equal(hasChapterModule('cgbse-g10-math-c9', 'cbse'), false);
  assert.equal(hasChapterModule('cgbse-g10-math-c10', 'cbse'), false);
  assert.equal(hasChapterModule('cgbse-g10-math-c11', 'cbse'), false);
  assert.equal(hasChapterModule('cgbse-g10-math-c12', 'cbse'), false);
  assert.equal(hasChapterModule('cgbse-g10-math-c13', 'cbse'), false);
  assert.equal(hasChapterModule('cgbse-g10-math-c14', 'cbse'), false);
  assert.equal(hasChapterModule('cgbse-g10-math-c15', 'cbse'), false);
  assert.equal(hasChapterModule('cgbse-g10-math-c16', 'cbse'), false);
  assert.equal(hasChapterModule('cgbse-g10-hin-c1', 'cbse'), false);
  assert.equal(getChapterStudyMode('cgbse-g10-math-c1', 'cbse'), null);
  assert.equal(getChapterStudyMode('cgbse-g10-math-c2', 'cbse'), null);
  assert.equal(getChapterStudyMode('cgbse-g10-math-c3', 'cbse'), null);
  assert.equal(getChapterStudyMode('cgbse-g10-math-c4', 'cbse'), null);
  assert.equal(getChapterStudyMode('cgbse-g10-math-c5', 'cbse'), null);
  assert.equal(getChapterStudyMode('cgbse-g10-math-c6', 'cbse'), null);
  assert.equal(getChapterStudyMode('cgbse-g10-math-c7', 'cbse'), null);
  assert.equal(getChapterStudyMode('cgbse-g10-math-c8', 'cbse'), null);
  assert.equal(getChapterStudyMode('cgbse-g10-math-c9', 'cbse'), null);
  assert.equal(getChapterStudyMode('cgbse-g10-math-c10', 'cbse'), null);
  assert.equal(getChapterStudyMode('cgbse-g10-math-c11', 'cbse'), null);
  assert.equal(getChapterStudyMode('cgbse-g10-math-c12', 'cbse'), null);
  assert.equal(getChapterStudyMode('cgbse-g10-math-c13', 'cbse'), null);
  assert.equal(getChapterStudyMode('cgbse-g10-math-c14', 'cbse'), null);
  assert.equal(getChapterStudyMode('cgbse-g10-math-c15', 'cbse'), null);
  assert.equal(getChapterStudyMode('cgbse-g10-math-c16', 'cbse'), null);

  assert.equal(await loadChapterModule('cgbse-g10-math-c1', 'cbse'), null);
  assert.equal(await loadChapterModule('cgbse-g10-math-c2', 'cbse'), null);
  assert.equal(await loadChapterModule('cgbse-g10-math-c3', 'cbse'), null);
  assert.equal(await loadChapterModule('cgbse-g10-math-c4', 'cbse'), null);
  assert.equal(await loadChapterModule('cgbse-g10-math-c5', 'cbse'), null);
  assert.equal(await loadChapterModule('cgbse-g10-math-c6', 'cbse'), null);
  assert.equal(await loadChapterModule('cgbse-g10-math-c7', 'cbse'), null);
  assert.equal(await loadChapterModule('cgbse-g10-math-c8', 'cbse'), null);
  assert.equal(await loadChapterModule('cgbse-g10-math-c9', 'cbse'), null);
  assert.equal(await loadChapterModule('cgbse-g10-math-c10', 'cbse'), null);
  assert.equal(await loadChapterModule('cgbse-g10-math-c11', 'cbse'), null);
  assert.equal(await loadChapterModule('cgbse-g10-math-c12', 'cbse'), null);
  assert.equal(await loadChapterModule('cgbse-g10-math-c13', 'cbse'), null);
  assert.equal(await loadChapterModule('cgbse-g10-math-c14', 'cbse'), null);
  assert.equal(await loadChapterModule('cgbse-g10-math-c15', 'cbse'), null);
  assert.equal(await loadChapterModule('cgbse-g10-math-c16', 'cbse'), null);
  assert.equal(await loadChapterModule('cgbse-g10-hin-c1', 'cbse'), null);
  assert.equal(await loadChapterModule('cbse-g10-math-c1', 'cbse'), null);
  assert.equal(await loadChapterModule('cgbse-g10-math-nonexistent', 'cgbse'), null);
});
