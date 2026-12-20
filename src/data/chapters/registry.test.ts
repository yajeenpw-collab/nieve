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
  assert.equal(hasChapterModule('cgbse-g10-hin-c1', 'cbse'), false);
  assert.equal(getChapterStudyMode('cgbse-g10-math-c1', 'cbse'), null);

  assert.equal(await loadChapterModule('cgbse-g10-math-c1', 'cbse'), null);
  assert.equal(await loadChapterModule('cgbse-g10-hin-c1', 'cbse'), null);
  assert.equal(await loadChapterModule('cbse-g10-math-c1', 'cbse'), null);
  assert.equal(await loadChapterModule('cgbse-g10-math-nonexistent', 'cgbse'), null);
});
