import test from 'node:test';
import assert from 'node:assert/strict';
import {
  areAlgebraicExpressionsEqual,
  evaluateBooleanVerification,
  evaluateDivisionOrProof,
  evaluateExpressionAnswer,
  evaluateMcqAnswer,
  normalizeAlgebraicExpression,
} from './mathEquivalence';

test('normalizes whitespace, unicode minus signs, and superscript exponents', () => {
  assert.equal(normalizeAlgebraicExpression('x³ − 4x² + 19x − 65'), 'x^3-4x^2+19x-65');
  assert.equal(normalizeAlgebraicExpression('  3x + 2 m  ', 'm'), '3x+2');
  assert.equal(normalizeAlgebraicExpression('14x units', 'units'), '14x');
});

test('handles Q4-Q12 algebraic equivalence across superscripts, carets, commutative terms, and multiple variables', () => {
  // Q4 quotient & remainder
  assert.equal(
    areAlgebraicExpressionsEqual('x^3 - 4x^2 + 19x - 65', 'x³ − 4x² + 19x − 65'),
    true
  );
  assert.equal(
    areAlgebraicExpressionsEqual('-65 + 19x - 4x^2 + x^3', 'x³ − 4x² + 19x − 65'),
    true
  );
  assert.equal(areAlgebraicExpressionsEqual('133 + 227x', '227x + 133'), true);
  assert.equal(areAlgebraicExpressionsEqual('x^3 - 4x^2 + 18x - 65', 'x³ − 4x² + 19x − 65'), false);

  // Q5 multivariate x - y & commutative -y + x
  assert.equal(areAlgebraicExpressionsEqual('x - y', 'x − y'), true);
  assert.equal(areAlgebraicExpressionsEqual('-y + x', 'x − y'), true);
  assert.equal(areAlgebraicExpressionsEqual('y - x', 'x − y'), false);
  assert.equal(areAlgebraicExpressionsEqual('x^2 - 2yx + y^2', 'x² − 2xy + y²'), true);

  // Q6 variable a, b -> quotient 1, remainder b
  assert.equal(areAlgebraicExpressionsEqual('1', '1'), true);
  assert.equal(areAlgebraicExpressionsEqual('b', 'b'), true);
  assert.equal(areAlgebraicExpressionsEqual('+1b', 'b'), true);
  assert.equal(areAlgebraicExpressionsEqual('-b', 'b'), false);

  // Q7 & Q8 dividend expressions
  assert.equal(areAlgebraicExpressionsEqual('3x^3 + x^2 + 5', '3x³ + x² + 5'), true);
  assert.equal(areAlgebraicExpressionsEqual('5 + x^2 + 3x^3', '3x³ + x² + 5'), true);
  assert.equal(areAlgebraicExpressionsEqual('4x^2 - 3x - 7', '4x² − 3x − 7'), true);
  assert.equal(areAlgebraicExpressionsEqual('-7 - 3x + 4x^2', '4x² − 3x − 7'), true);

  // Q9 proof quotient & remainder
  assert.equal(areAlgebraicExpressionsEqual('4x^2 + 7x + 9', '4x² + 7x + 9'), true);
  assert.equal(areAlgebraicExpressionsEqual('0', '0'), true);

  // Q10 negative constant remainder
  assert.equal(areAlgebraicExpressionsEqual('-3', '−3'), true);
  assert.equal(areAlgebraicExpressionsEqual('3', '−3'), false);

  // Q11 & Q12 expressions with optional unit suffix
  assert.equal(areAlgebraicExpressionsEqual('2 + 3x', '3x + 2', { unitSuffix: 'm' }), true);
  assert.equal(areAlgebraicExpressionsEqual('3x + 2 m', '3x + 2', { unitSuffix: 'm' }), true);
  assert.equal(areAlgebraicExpressionsEqual('14x', '14x', { unitSuffix: 'units' }), true);
  assert.equal(areAlgebraicExpressionsEqual('14x units', '14x', { unitSuffix: 'units' }), true);
});

test('evaluates all five interactive question types accurately', () => {
  // division & prove-division
  const divOk = evaluateDivisionOrProof('x − y', '0', '-y + x', '0');
  assert.deepEqual(divOk, { isCorrect: true, quotientCorrect: true, remainderCorrect: true });

  const divPartial = evaluateDivisionOrProof('4x² + 7x + 9', '0', '4x^2 + 7x + 9', '1');
  assert.deepEqual(divPartial, { isCorrect: false, quotientCorrect: true, remainderCorrect: false });

  // expression
  assert.deepEqual(evaluateExpressionAnswer('3x + 2', '2 + 3x', 'm'), {
    isCorrect: true,
    answerCorrect: true,
  });

  // verify-boolean (Q10: No + remainder -3)
  assert.deepEqual(evaluateBooleanVerification('no', '−3', 'no', '-3'), {
    isCorrect: true,
    choiceCorrect: true,
    remainderCorrect: true,
  });
  assert.deepEqual(evaluateBooleanVerification('no', '−3', 'yes', '-3'), {
    isCorrect: false,
    choiceCorrect: false,
    remainderCorrect: true,
  });
  assert.deepEqual(evaluateBooleanVerification('no', '−3', 'no', '3'), {
    isCorrect: false,
    choiceCorrect: true,
    remainderCorrect: false,
  });

  // mcq
  assert.deepEqual(evaluateMcqAnswer('opt-b', 'opt-b'), { isCorrect: true, choiceCorrect: true });
  assert.deepEqual(evaluateMcqAnswer('opt-b', 'opt-a'), { isCorrect: false, choiceCorrect: false });
  assert.deepEqual(evaluateMcqAnswer('opt-b', null), { isCorrect: false, choiceCorrect: false });
});
