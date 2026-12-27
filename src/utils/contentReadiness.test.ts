import test from 'node:test';
import assert from 'node:assert/strict';
import {
  formatChapterDisplayTitle,
  getChapterReadiness,
  getGradeReadiness,
  getStudentGradeDescription,
  getSubjectReadiness,
  isExerciseContentReady,
  isSubjectContentReady,
} from './contentReadiness';
import { buildStableChapterId } from './academicValidation';

test('CGBSE Class 10 grade, live subjects, and live chapters report ready status', () => {
  const grade = getGradeReadiness('cgbse-g10', 'cgbse');
  assert.equal(grade.status, 'ready');
  assert.equal(grade.hasLiveContent, true);
  assert.equal(grade.readyChapterCount, 17);
  assert.equal(grade.readySubjectCount, 2);
  assert.equal(grade.label, 'Content Ready');

  const mathSubject = getSubjectReadiness('cgbse-g10-math', 'cgbse', 16);
  assert.equal(mathSubject.status, 'ready');
  assert.equal(mathSubject.isReady, true);
  assert.equal(mathSubject.readyChapterCount, 16);
  assert.equal(mathSubject.label, '16 Ready');
  assert.equal(isSubjectContentReady('cgbse-g10-math', 'cgbse'), true);

  const hindiSubject = getSubjectReadiness('cgbse-g10-hin', 'cgbse', 24);
  assert.equal(hindiSubject.status, 'ready');
  assert.equal(hindiSubject.isReady, true);
  assert.equal(hindiSubject.label, '1 Ready');

  const polyChapter = getChapterReadiness('cgbse-g10-math-c1', 'cgbse');
  assert.equal(polyChapter.status, 'ready');
  assert.equal(polyChapter.isReady, true);
  assert.equal(polyChapter.label, '4 Exercises');
  assert.equal(polyChapter.kind, 'exercises');
  assert.equal(isExerciseContentReady('cgbse-g10-math-c1-ex1', 'cgbse'), true);
  assert.equal(isExerciseContentReady('cgbse-g10-math-c1-ex2', 'cgbse'), true);
  assert.equal(isExerciseContentReady('cgbse-g10-math-c1-ex3', 'cgbse'), true);
  assert.equal(isExerciseContentReady('cgbse-g10-math-c1-ex4', 'cgbse'), true);

  const linearEqChapter = getChapterReadiness('cgbse-g10-math-c2', 'cgbse');
  assert.equal(linearEqChapter.status, 'ready');
  assert.equal(linearEqChapter.isReady, true);
  assert.equal(linearEqChapter.label, '3 Exercises');
  assert.equal(linearEqChapter.kind, 'exercises');
  assert.equal(isExerciseContentReady('cgbse-g10-math-c2-ex1', 'cgbse'), true);
  assert.equal(isExerciseContentReady('cgbse-g10-math-c2-ex2', 'cgbse'), true);
  assert.equal(isExerciseContentReady('cgbse-g10-math-c2-ex3', 'cgbse'), true);

  const quadraticEqChapter = getChapterReadiness('cgbse-g10-math-c3', 'cgbse');
  assert.equal(quadraticEqChapter.status, 'ready');
  assert.equal(quadraticEqChapter.isReady, true);
  assert.equal(quadraticEqChapter.label, '5 Exercises');
  assert.equal(quadraticEqChapter.kind, 'exercises');
  assert.equal(isExerciseContentReady('cgbse-g10-math-c3-ex1', 'cgbse'), true);
  assert.equal(isExerciseContentReady('cgbse-g10-math-c3-ex2', 'cgbse'), true);
  assert.equal(isExerciseContentReady('cgbse-g10-math-c3-ex3', 'cgbse'), true);
  assert.equal(isExerciseContentReady('cgbse-g10-math-c3-ex4', 'cgbse'), true);
  assert.equal(isExerciseContentReady('cgbse-g10-math-c3-ex5', 'cgbse'), true);

  const arithmeticProgChapter = getChapterReadiness('cgbse-g10-math-c4', 'cgbse');
  assert.equal(arithmeticProgChapter.status, 'ready');
  assert.equal(arithmeticProgChapter.isReady, true);
  assert.equal(arithmeticProgChapter.label, '3 Exercises');
  assert.equal(arithmeticProgChapter.kind, 'exercises');
  assert.equal(isExerciseContentReady('cgbse-g10-math-c4-ex1', 'cgbse'), true);
  assert.equal(isExerciseContentReady('cgbse-g10-math-c4-ex2', 'cgbse'), true);
  assert.equal(isExerciseContentReady('cgbse-g10-math-c4-ex3', 'cgbse'), true);

  const ratioPropChapter = getChapterReadiness('cgbse-g10-math-c5', 'cgbse');
  assert.equal(ratioPropChapter.status, 'ready');
  assert.equal(ratioPropChapter.isReady, true);
  assert.equal(ratioPropChapter.label, '3 Exercises');
  assert.equal(ratioPropChapter.kind, 'exercises');
  assert.equal(isExerciseContentReady('cgbse-g10-math-c5-ex1', 'cgbse'), true);
  assert.equal(isExerciseContentReady('cgbse-g10-math-c5-ex2', 'cgbse'), true);
  assert.equal(isExerciseContentReady('cgbse-g10-math-c5-ex3', 'cgbse'), true);

  const coordGeomChapter = getChapterReadiness('cgbse-g10-math-c6', 'cgbse');
  assert.equal(coordGeomChapter.status, 'ready');
  assert.equal(coordGeomChapter.isReady, true);
  assert.equal(coordGeomChapter.label, '3 Exercises');
  assert.equal(coordGeomChapter.kind, 'exercises');
  assert.equal(isExerciseContentReady('cgbse-g10-math-c6-ex1', 'cgbse'), true);
  assert.equal(isExerciseContentReady('cgbse-g10-math-c6-ex2', 'cgbse'), true);
  assert.equal(isExerciseContentReady('cgbse-g10-math-c6-ex3', 'cgbse'), true);

  const graphsChapter = getChapterReadiness('cgbse-g10-math-c7', 'cgbse');
  assert.equal(graphsChapter.status, 'ready');
  assert.equal(graphsChapter.isReady, true);
  assert.equal(graphsChapter.label, '1 Exercise');
  assert.equal(graphsChapter.kind, 'exercises');
  assert.equal(isExerciseContentReady('cgbse-g10-math-c7-ex1', 'cgbse'), true);

  const bankingTaxChapter = getChapterReadiness('cgbse-g10-math-c8', 'cgbse');
  assert.equal(bankingTaxChapter.status, 'ready');
  assert.equal(bankingTaxChapter.isReady, true);
  assert.equal(bankingTaxChapter.label, '2 Exercises');
  assert.equal(bankingTaxChapter.kind, 'exercises');
  assert.equal(isExerciseContentReady('cgbse-g10-math-c8-ex1', 'cgbse'), true);
  assert.equal(isExerciseContentReady('cgbse-g10-math-c8-ex2', 'cgbse'), true);

  const trigoChapter = getChapterReadiness('cgbse-g10-math-c9', 'cgbse');
  assert.equal(trigoChapter.status, 'ready');
  assert.equal(trigoChapter.isReady, true);
  assert.equal(trigoChapter.label, '3 Exercises');
  assert.equal(trigoChapter.kind, 'exercises');
  assert.equal(isExerciseContentReady('cgbse-g10-math-c9-ex1', 'cgbse'), true);
  assert.equal(isExerciseContentReady('cgbse-g10-math-c9-ex2', 'cgbse'), true);
  assert.equal(isExerciseContentReady('cgbse-g10-math-c9-ex3', 'cgbse'), true);

  const heightDistChapter = getChapterReadiness('cgbse-g10-math-c10', 'cgbse');
  assert.equal(heightDistChapter.status, 'ready');
  assert.equal(heightDistChapter.isReady, true);
  assert.equal(heightDistChapter.label, '1 Exercise');
  assert.equal(heightDistChapter.kind, 'exercises');
  assert.equal(isExerciseContentReady('cgbse-g10-math-c10-ex1', 'cgbse'), true);

  const similarityChapter = getChapterReadiness('cgbse-g10-math-c11', 'cgbse');
  assert.equal(similarityChapter.status, 'ready');
  assert.equal(similarityChapter.isReady, true);
  assert.equal(similarityChapter.label, '5 Exercises');
  assert.equal(similarityChapter.kind, 'exercises');
  assert.equal(isExerciseContentReady('cgbse-g10-math-c11-ex1', 'cgbse'), true);
  assert.equal(isExerciseContentReady('cgbse-g10-math-c11-ex2', 'cgbse'), true);
  assert.equal(isExerciseContentReady('cgbse-g10-math-c11-ex3', 'cgbse'), true);
  assert.equal(isExerciseContentReady('cgbse-g10-math-c11-ex4', 'cgbse'), true);
  assert.equal(isExerciseContentReady('cgbse-g10-math-c11-ex5', 'cgbse'), true);

  const circlesChapter = getChapterReadiness('cgbse-g10-math-c12', 'cgbse');
  assert.equal(circlesChapter.status, 'ready');
  assert.equal(circlesChapter.isReady, true);
  assert.equal(circlesChapter.label, '5 Exercises');
  assert.equal(circlesChapter.kind, 'exercises');
  assert.equal(isExerciseContentReady('cgbse-g10-math-c12-ex1', 'cgbse'), true);
  assert.equal(isExerciseContentReady('cgbse-g10-math-c12-ex2', 'cgbse'), true);
  assert.equal(isExerciseContentReady('cgbse-g10-math-c12-ex3', 'cgbse'), true);
  assert.equal(isExerciseContentReady('cgbse-g10-math-c12-ex4', 'cgbse'), true);
  assert.equal(isExerciseContentReady('cgbse-g10-math-c12-ex5', 'cgbse'), true);

  const constructionsChapter = getChapterReadiness('cgbse-g10-math-c13', 'cgbse');
  assert.equal(constructionsChapter.status, 'ready');
  assert.equal(constructionsChapter.isReady, true);
  assert.equal(constructionsChapter.label, '3 Exercises');
  assert.equal(constructionsChapter.kind, 'exercises');
  assert.equal(isExerciseContentReady('cgbse-g10-math-c13-ex1', 'cgbse'), true);
  assert.equal(isExerciseContentReady('cgbse-g10-math-c13-ex2', 'cgbse'), true);
  assert.equal(isExerciseContentReady('cgbse-g10-math-c13-ex3', 'cgbse'), true);

  const proofsChapter = getChapterReadiness('cgbse-g10-math-c14', 'cgbse');
  assert.equal(proofsChapter.status, 'ready');
  assert.equal(proofsChapter.isReady, true);
  assert.equal(proofsChapter.label, '3 Exercises');
  assert.equal(proofsChapter.kind, 'exercises');
  assert.equal(isExerciseContentReady('cgbse-g10-math-c14-ex1', 'cgbse'), true);
  assert.equal(isExerciseContentReady('cgbse-g10-math-c14-ex2', 'cgbse'), true);
  assert.equal(isExerciseContentReady('cgbse-g10-math-c14-ex3', 'cgbse'), true);

  const solidsChapter = getChapterReadiness('cgbse-g10-math-c15', 'cgbse');
  assert.equal(solidsChapter.status, 'ready');
  assert.equal(solidsChapter.isReady, true);
  assert.equal(solidsChapter.label, '5 Exercises');
  assert.equal(solidsChapter.kind, 'exercises');
  assert.equal(isExerciseContentReady('cgbse-g10-math-c15-ex1', 'cgbse'), true);
  assert.equal(isExerciseContentReady('cgbse-g10-math-c15-ex2', 'cgbse'), true);
  assert.equal(isExerciseContentReady('cgbse-g10-math-c15-ex3', 'cgbse'), true);
  assert.equal(isExerciseContentReady('cgbse-g10-math-c15-ex4', 'cgbse'), true);
  assert.equal(isExerciseContentReady('cgbse-g10-math-c15-ex5', 'cgbse'), true);

  const dataAnalysisChapter = getChapterReadiness('cgbse-g10-math-c16', 'cgbse');
  assert.equal(dataAnalysisChapter.status, 'ready');
  assert.equal(dataAnalysisChapter.isReady, true);
  assert.equal(dataAnalysisChapter.label, '2 Exercises');
  assert.equal(dataAnalysisChapter.kind, 'exercises');
  assert.equal(isExerciseContentReady('cgbse-g10-math-c16-ex1', 'cgbse'), true);
  assert.equal(isExerciseContentReady('cgbse-g10-math-c16-ex2', 'cgbse'), true);

  const hindiCh1 = getChapterReadiness('cgbse-g10-hin-c1', 'cgbse');
  assert.equal(hindiCh1.status, 'ready');
  assert.equal(hindiCh1.isReady, true);
  assert.equal(hindiCh1.label, '4 Sections');
  assert.equal(hindiCh1.kind, 'textbook-qa');
});

test('CGBSE non-live classes, syllabus-only subjects, and Chapter 2+ report syllabus/coming-soon', () => {
  const grade9 = getGradeReadiness('cgbse-g9', 'cgbse');
  assert.equal(grade9.status, 'syllabus-listed');
  assert.equal(grade9.hasLiveContent, false);
  assert.equal(grade9.label, 'Syllabus Listed');

  const grade1 = getGradeReadiness('cgbse-g1', 'cgbse');
  assert.equal(grade1.status, 'syllabus-listed');
  assert.equal(grade1.label, 'Syllabus Listed');

  const science = getSubjectReadiness('cgbse-g10-sci', 'cgbse', 18);
  assert.equal(science.status, 'syllabus-only');
  assert.equal(science.isReady, false);
  assert.equal(science.readyChapterCount, 0);
  assert.equal(science.label, 'Syllabus Only');
  assert.equal(isSubjectContentReady('cgbse-g10-sci', 'cgbse'), false);

  const hindiCh2Id = buildStableChapterId('cgbse-g10-hin', 'माटीवाली');
  const hindiCh2 = getChapterReadiness(hindiCh2Id, 'cgbse');
  assert.equal(hindiCh2.status, 'coming-soon');
  assert.equal(hindiCh2.isReady, false);
  assert.equal(hindiCh2.label, 'Coming Soon');
});

test('CBSE board is strictly isolated and never inherits CGBSE readiness', () => {
  assert.equal(getGradeReadiness('cbse-g10', 'cbse').status, 'coming-soon');
  assert.equal(getGradeReadiness('cbse-g10', 'cbse').label, 'Coming Soon');
  assert.equal(getGradeReadiness('cgbse-g10', 'cbse').status, 'coming-soon');
  assert.equal(getGradeReadiness('cgbse-g10', 'cbse').hasLiveContent, false);

  assert.equal(getSubjectReadiness('cbse-g10-math', 'cbse', 16).status, 'coming-soon');
  assert.equal(getSubjectReadiness('cgbse-g10-math', 'cbse', 16).isReady, false);
  assert.equal(isSubjectContentReady('cgbse-g10-math', 'cbse'), false);

  assert.equal(getChapterReadiness('cgbse-g10-math-c1', 'cbse').isReady, false);
  assert.equal(getChapterReadiness('cgbse-g10-math-c1', 'cbse').label, 'Coming Soon');
  assert.equal(isExerciseContentReady('cgbse-g10-math-c1-ex1', 'cbse'), false);
  assert.equal(isExerciseContentReady('cgbse-g10-math-c1-ex2', 'cbse'), false);
  assert.equal(isExerciseContentReady('cgbse-g10-math-c1-ex3', 'cbse'), false);
  assert.equal(isExerciseContentReady('cgbse-g10-math-c1-ex4', 'cbse'), false);
  assert.equal(getChapterReadiness('cgbse-g10-math-c2', 'cbse').isReady, false);
  assert.equal(getChapterReadiness('cgbse-g10-math-c2', 'cbse').label, 'Coming Soon');
  assert.equal(isExerciseContentReady('cgbse-g10-math-c2-ex1', 'cbse'), false);
  assert.equal(isExerciseContentReady('cgbse-g10-math-c2-ex2', 'cbse'), false);
  assert.equal(isExerciseContentReady('cgbse-g10-math-c2-ex3', 'cbse'), false);
  assert.equal(getChapterReadiness('cgbse-g10-math-c3', 'cbse').isReady, false);
  assert.equal(getChapterReadiness('cgbse-g10-math-c3', 'cbse').label, 'Coming Soon');
  assert.equal(isExerciseContentReady('cgbse-g10-math-c3-ex1', 'cbse'), false);
  assert.equal(isExerciseContentReady('cgbse-g10-math-c3-ex2', 'cbse'), false);
  assert.equal(isExerciseContentReady('cgbse-g10-math-c3-ex3', 'cbse'), false);
  assert.equal(isExerciseContentReady('cgbse-g10-math-c3-ex4', 'cbse'), false);
  assert.equal(isExerciseContentReady('cgbse-g10-math-c3-ex5', 'cbse'), false);
  assert.equal(getChapterReadiness('cgbse-g10-math-c4', 'cbse').isReady, false);
  assert.equal(getChapterReadiness('cgbse-g10-math-c4', 'cbse').label, 'Coming Soon');
  assert.equal(isExerciseContentReady('cgbse-g10-math-c4-ex1', 'cbse'), false);
  assert.equal(isExerciseContentReady('cgbse-g10-math-c4-ex2', 'cbse'), false);
  assert.equal(isExerciseContentReady('cgbse-g10-math-c4-ex3', 'cbse'), false);
  assert.equal(getChapterReadiness('cgbse-g10-math-c5', 'cbse').isReady, false);
  assert.equal(getChapterReadiness('cgbse-g10-math-c5', 'cbse').label, 'Coming Soon');
  assert.equal(isExerciseContentReady('cgbse-g10-math-c5-ex1', 'cbse'), false);
  assert.equal(isExerciseContentReady('cgbse-g10-math-c5-ex2', 'cbse'), false);
  assert.equal(isExerciseContentReady('cgbse-g10-math-c5-ex3', 'cbse'), false);
  assert.equal(getChapterReadiness('cgbse-g10-math-c6', 'cbse').isReady, false);
  assert.equal(getChapterReadiness('cgbse-g10-math-c6', 'cbse').label, 'Coming Soon');
  assert.equal(isExerciseContentReady('cgbse-g10-math-c6-ex1', 'cbse'), false);
  assert.equal(isExerciseContentReady('cgbse-g10-math-c6-ex2', 'cbse'), false);
  assert.equal(isExerciseContentReady('cgbse-g10-math-c6-ex3', 'cbse'), false);
  assert.equal(getChapterReadiness('cgbse-g10-math-c7', 'cbse').isReady, false);
  assert.equal(getChapterReadiness('cgbse-g10-math-c7', 'cbse').label, 'Coming Soon');
  assert.equal(isExerciseContentReady('cgbse-g10-math-c7-ex1', 'cbse'), false);
  assert.equal(getChapterReadiness('cgbse-g10-math-c8', 'cbse').isReady, false);
  assert.equal(getChapterReadiness('cgbse-g10-math-c8', 'cbse').label, 'Coming Soon');
  assert.equal(isExerciseContentReady('cgbse-g10-math-c8-ex1', 'cbse'), false);
  assert.equal(isExerciseContentReady('cgbse-g10-math-c8-ex2', 'cbse'), false);
  assert.equal(getChapterReadiness('cgbse-g10-math-c9', 'cbse').isReady, false);
  assert.equal(getChapterReadiness('cgbse-g10-math-c9', 'cbse').label, 'Coming Soon');
  assert.equal(isExerciseContentReady('cgbse-g10-math-c9-ex1', 'cbse'), false);
  assert.equal(isExerciseContentReady('cgbse-g10-math-c9-ex2', 'cbse'), false);
  assert.equal(isExerciseContentReady('cgbse-g10-math-c9-ex3', 'cbse'), false);
  assert.equal(getChapterReadiness('cgbse-g10-math-c10', 'cbse').isReady, false);
  assert.equal(getChapterReadiness('cgbse-g10-math-c10', 'cbse').label, 'Coming Soon');
  assert.equal(isExerciseContentReady('cgbse-g10-math-c10-ex1', 'cbse'), false);
  assert.equal(getChapterReadiness('cgbse-g10-math-c11', 'cbse').isReady, false);
  assert.equal(getChapterReadiness('cgbse-g10-math-c11', 'cbse').label, 'Coming Soon');
  assert.equal(isExerciseContentReady('cgbse-g10-math-c11-ex1', 'cbse'), false);
  assert.equal(isExerciseContentReady('cgbse-g10-math-c11-ex2', 'cbse'), false);
  assert.equal(isExerciseContentReady('cgbse-g10-math-c11-ex3', 'cbse'), false);
  assert.equal(isExerciseContentReady('cgbse-g10-math-c11-ex4', 'cbse'), false);
  assert.equal(isExerciseContentReady('cgbse-g10-math-c11-ex5', 'cbse'), false);
  assert.equal(getChapterReadiness('cgbse-g10-math-c12', 'cbse').isReady, false);
  assert.equal(getChapterReadiness('cgbse-g10-math-c12', 'cbse').label, 'Coming Soon');
  assert.equal(isExerciseContentReady('cgbse-g10-math-c12-ex1', 'cbse'), false);
  assert.equal(isExerciseContentReady('cgbse-g10-math-c12-ex2', 'cbse'), false);
  assert.equal(isExerciseContentReady('cgbse-g10-math-c12-ex3', 'cbse'), false);
  assert.equal(isExerciseContentReady('cgbse-g10-math-c12-ex4', 'cbse'), false);
  assert.equal(isExerciseContentReady('cgbse-g10-math-c12-ex5', 'cbse'), false);
  assert.equal(getChapterReadiness('cgbse-g10-math-c13', 'cbse').isReady, false);
  assert.equal(getChapterReadiness('cgbse-g10-math-c13', 'cbse').label, 'Coming Soon');
  assert.equal(isExerciseContentReady('cgbse-g10-math-c13-ex1', 'cbse'), false);
  assert.equal(isExerciseContentReady('cgbse-g10-math-c13-ex2', 'cbse'), false);
  assert.equal(isExerciseContentReady('cgbse-g10-math-c13-ex3', 'cbse'), false);
  assert.equal(getChapterReadiness('cgbse-g10-math-c14', 'cbse').isReady, false);
  assert.equal(getChapterReadiness('cgbse-g10-math-c14', 'cbse').label, 'Coming Soon');
  assert.equal(isExerciseContentReady('cgbse-g10-math-c14-ex1', 'cbse'), false);
  assert.equal(isExerciseContentReady('cgbse-g10-math-c14-ex2', 'cbse'), false);
  assert.equal(isExerciseContentReady('cgbse-g10-math-c14-ex3', 'cbse'), false);
  assert.equal(getChapterReadiness('cgbse-g10-math-c15', 'cbse').isReady, false);
  assert.equal(getChapterReadiness('cgbse-g10-math-c15', 'cbse').label, 'Coming Soon');
  assert.equal(isExerciseContentReady('cgbse-g10-math-c15-ex1', 'cbse'), false);
  assert.equal(isExerciseContentReady('cgbse-g10-math-c15-ex2', 'cbse'), false);
  assert.equal(isExerciseContentReady('cgbse-g10-math-c15-ex3', 'cbse'), false);
  assert.equal(isExerciseContentReady('cgbse-g10-math-c15-ex4', 'cbse'), false);
  assert.equal(isExerciseContentReady('cgbse-g10-math-c15-ex5', 'cbse'), false);
  assert.equal(getChapterReadiness('cgbse-g10-math-c16', 'cbse').isReady, false);
  assert.equal(getChapterReadiness('cgbse-g10-math-c16', 'cbse').label, 'Coming Soon');
  assert.equal(isExerciseContentReady('cgbse-g10-math-c16-ex1', 'cbse'), false);
  assert.equal(isExerciseContentReady('cgbse-g10-math-c16-ex2', 'cbse'), false);
});

test('formatChapterDisplayTitle normalizes English casing while preserving Hindi/Sanskrit and IDs', () => {
  assert.equal(
    formatChapterDisplayTitle('Linear Equation in two variables'),
    'Linear Equation in Two Variables'
  );
  assert.equal(
    formatChapterDisplayTitle('Quadratic Equation in one variable'),
    'Quadratic Equation in One Variable'
  );
  assert.equal(formatChapterDisplayTitle('Co-Ordinate Geometry'), 'Co-ordinate Geometry');
  assert.equal(
    formatChapterDisplayTitle('Light: Reflection and Refraction From Plane Surface'),
    'Light: Reflection and Refraction from Plane Surface'
  );
  assert.equal(
    formatChapterDisplayTitle('How The Little Kite Learned To Fly?'),
    'How the Little Kite Learned to Fly?'
  );
  assert.equal(
    formatChapterDisplayTitle('Daddy’s Enduring Script'),
    'Daddy’s Enduring Script'
  );
  assert.equal(
    formatChapterDisplayTitle('Chemistry of Non-Metals'),
    'Chemistry of Non-Metals'
  );
  assert.equal(
    formatChapterDisplayTitle('चंद्रगहना से लौटती बेर'),
    'चंद्रगहना से लौटती बेर'
  );
  assert.equal(formatChapterDisplayTitle('स्वामी आत्मानन्दः'), 'स्वामी आत्मानन्दः');

  // Verify raw canonical ID generation remains unchanged
  const rawTitle = 'Linear Equation in two variables';
  assert.equal(
    buildStableChapterId('cgbse-g10-math', rawTitle),
    buildStableChapterId('cgbse-g10-math', 'Linear Equation in two variables')
  );
});

test('getStudentGradeDescription returns student-friendly copy with fallback', () => {
  assert.equal(
    getStudentGradeDescription(2, 'Early childhood education'),
    'Building confidence in numbers, language, and nature.'
  );
  assert.equal(
    getStudentGradeDescription(10, 'Secondary board examination year'),
    'Board exam syllabus, worked examples, and exercises.'
  );
  assert.equal(getStudentGradeDescription(99, 'Custom grade'), 'Custom grade');
});
