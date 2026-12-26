import test from 'node:test';
import assert from 'node:assert/strict';
import {
  areAlgebraicExpressionsEqual,
  areFactoredExpressionsEqual,
  areFactorListExpressionsEqual,
  areLinearEquationsEqual,
  evaluateBooleanVerification,
  evaluateDivisionOrProof,
  evaluateDualInputAnswer,
  evaluateExpressionAnswer,
  evaluateMcqAnswer,
  normalizeAlgebraicExpression,
  parseFactoredForm,
  parseMultivariatePolynomial,
  parseNumericOrRational,
} from './mathEquivalence';

test('normalizes whitespace, unicode minus signs, superscripts, and optional units', () => {
  assert.equal(normalizeAlgebraicExpression('x³ − 4x² + 19x − 65'), 'x^3-4x^2+19x-65');
  assert.equal(normalizeAlgebraicExpression('  2y³ + 4y²  '), '2y^3+4y^2');
  assert.equal(normalizeAlgebraicExpression('  3x + 2 m  ', 'm'), '3x+2');
  assert.equal(normalizeAlgebraicExpression('14x units', 'units'), '14x');
  assert.equal(normalizeAlgebraicExpression('14x unit', 'units'), '14x');
});

test('handles multivariate polynomial equivalence and commutative term ordering', () => {
  // Single-variable superscript vs caret & term order
  assert.equal(areAlgebraicExpressionsEqual('x^3 + 2x^2 - 5', 'x³ + 2x² − 5'), true);
  assert.equal(areAlgebraicExpressionsEqual('2 + 3x', '3x + 2'), true);
  assert.equal(areAlgebraicExpressionsEqual('-2 + x', 'x − 2'), true);

  // Multivariate x, y
  assert.equal(areAlgebraicExpressionsEqual('x - y', 'x − y'), true);
  assert.equal(areAlgebraicExpressionsEqual('-y + x', 'x − y'), true);
  assert.equal(areAlgebraicExpressionsEqual('y - x', 'x − y'), false);
  assert.equal(areAlgebraicExpressionsEqual('x^2 - 2yx + y^2', 'x² − 2xy + y²'), true);
  assert.equal(areAlgebraicExpressionsEqual('y^2 + x^2 - 2xy', 'x² − 2xy + y²'), true);

  // Multivariate a, b
  assert.equal(areAlgebraicExpressionsEqual('1', '1'), true);
  assert.equal(areAlgebraicExpressionsEqual('b', 'b'), true);
  assert.equal(areAlgebraicExpressionsEqual('+1b', 'b'), true);
  assert.equal(areAlgebraicExpressionsEqual('a - b', '-b + a'), true);
  assert.equal(areAlgebraicExpressionsEqual('-b', 'b'), false);

  // Reject invalid syntax gracefully
  assert.equal(parseMultivariatePolynomial('3x + (2'), null);
  assert.equal(parseMultivariatePolynomial(''), null);
  assert.equal(areAlgebraicExpressionsEqual('3x + ', '3x'), false);
});

test('handles expression normalization with optional unit suffixes', () => {
  assert.equal(areAlgebraicExpressionsEqual('3x^3 + x^2 + 5', '3x³ + x² + 5'), true);
  assert.equal(areAlgebraicExpressionsEqual('5 + x^2 + 3x^3', '3x³ + x² + 5'), true);
  assert.equal(areAlgebraicExpressionsEqual('2 + 3x', '3x + 2', { unitSuffix: 'm' }), true);
  assert.equal(areAlgebraicExpressionsEqual('3x + 2 m', '3x + 2', { unitSuffix: 'm' }), true);
  assert.equal(areAlgebraicExpressionsEqual('14x units', '14x', { unitSuffix: 'units' }), true);
  assert.equal(areAlgebraicExpressionsEqual('14x', '14x', { unitSuffix: 'units' }), true);
  assert.equal(areAlgebraicExpressionsEqual('3x + 1', '3x + 2', { unitSuffix: 'm' }), false);
});

test('evaluates all five interactive question types accurately', () => {
  // division & prove-division
  assert.deepEqual(evaluateDivisionOrProof('x − y', '0', '-y + x', '0'), {
    isCorrect: true,
    quotientCorrect: true,
    remainderCorrect: true,
  });
  assert.deepEqual(evaluateDivisionOrProof('4x² + 7x + 9', '0', '4x^2 + 7x + 9', '1'), {
    isCorrect: false,
    quotientCorrect: true,
    remainderCorrect: false,
  });

  // expression
  assert.deepEqual(evaluateExpressionAnswer('3x + 2', '2 + 3x', 'm'), {
    isCorrect: true,
    answerCorrect: true,
  });
  assert.deepEqual(evaluateExpressionAnswer('3x + 2', '3x - 2', 'm'), {
    isCorrect: false,
    answerCorrect: false,
  });

  // verify-boolean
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
  assert.deepEqual(evaluateBooleanVerification('yes', '0', null, '0'), {
    isCorrect: false,
    choiceCorrect: false,
    remainderCorrect: true,
  });

  // mcq
  assert.deepEqual(evaluateMcqAnswer('opt-b', 'opt-b'), { isCorrect: true, choiceCorrect: true });
  assert.deepEqual(evaluateMcqAnswer('opt-b', 'opt-a'), { isCorrect: false, choiceCorrect: false });
  assert.deepEqual(evaluateMcqAnswer('opt-b', null), { isCorrect: false, choiceCorrect: false });
});

test('handles rational fraction normalization and equivalence for Remainder Theorem answers', () => {
  assert.equal(areAlgebraicExpressionsEqual('51/8', '51/8'), true);
  assert.equal(areAlgebraicExpressionsEqual('51 / 8', '51/8'), true);
  assert.equal(areAlgebraicExpressionsEqual('102/16', '51/8'), true);
  assert.equal(areAlgebraicExpressionsEqual('269/27', '269 / 27'), true);
  assert.equal(areAlgebraicExpressionsEqual('538 / 54', '269/27'), true);
  assert.equal(areAlgebraicExpressionsEqual('−1/3', '-1/3'), true);
  assert.equal(areAlgebraicExpressionsEqual('51/9', '51/8'), false);
  assert.equal(areAlgebraicExpressionsEqual('51/0', '51/8'), false);
  assert.equal(areAlgebraicExpressionsEqual('269/0', '269/0'), false);

  assert.deepEqual(evaluateExpressionAnswer('51/8', '51 / 8'), {
    isCorrect: true,
    answerCorrect: true,
  });
  assert.deepEqual(evaluateExpressionAnswer('269/27', '269 / 27'), {
    isCorrect: true,
    answerCorrect: true,
  });
});

test('matches canonical factored forms without expanding unfactored polynomials', () => {
  // Commutative factor order and term order inside factors
  assert.equal(areFactoredExpressionsEqual('(x + 1)(x - 4)', '(x - 4)(x + 1)'), true);
  assert.equal(areFactoredExpressionsEqual('(1 + x)(-4 + x)', '(x - 4)(x + 1)'), true);
  assert.equal(areFactoredExpressionsEqual('(4 + x)(x − 3)', '(x + 4)(x - 3)'), true);
  assert.equal(areFactoredExpressionsEqual('(3x + 1)(2x - 3)', '(2x - 3)(3x + 1)'), true);

  // Repeated-factor squares and expanded factor pairs interchangeably
  assert.equal(areFactoredExpressionsEqual('(x + 1)^2', '(x + 1)(x + 1)'), true);
  assert.equal(areFactoredExpressionsEqual('(x + 1)²', '(x + 1)(x + 1)'), true);
  assert.equal(areFactoredExpressionsEqual('12(x - 1)²', '12(x - 1)(x - 1)'), true);
  assert.equal(areFactoredExpressionsEqual('12(x - 1)^2', '12(x - 1)(x - 1)'), true);
  assert.equal(areFactoredExpressionsEqual('(12x + 1)(12x + 1)', '(12x + 1)^2'), true);
  assert.equal(areFactoredExpressionsEqual('(12x + 1)²', '(12x + 1)^2'), true);

  // Reject unfactored original polynomials, partial factors, stray terms, and wrong signs
  assert.equal(parseFactoredForm('x^2 - 3x - 4'), null);
  assert.equal(areFactoredExpressionsEqual('x^2 - 3x - 4', '(x - 4)(x + 1)'), false);
  assert.equal(areFactoredExpressionsEqual('(x^2 - 3x - 4)', '(x - 4)(x + 1)'), false);
  assert.equal(areFactoredExpressionsEqual('12(x^2 - 2x + 1)', '12(x - 1)(x - 1)'), false);
  assert.equal(areFactoredExpressionsEqual('(x - 4)(x + 1) + 0', '(x - 4)(x + 1)'), false);
  assert.equal(areFactoredExpressionsEqual('(x - 4)', '(x - 4)(x + 1)'), false);
  assert.equal(areFactoredExpressionsEqual('(x + 4)(x - 1)', '(x - 4)(x + 1)'), false);
  assert.equal(areFactoredExpressionsEqual('-(x - 4)(x + 1)', '(x - 4)(x + 1)'), false);

  assert.deepEqual(evaluateExpressionAnswer('(x - 4)(x + 1)', '(x + 1)(x - 4)', undefined, 'factored'), {
    isCorrect: true,
    answerCorrect: true,
  });
  assert.deepEqual(evaluateExpressionAnswer('(x - 4)(x + 1)', 'x^2 - 3x - 4', undefined, 'factored'), {
    isCorrect: false,
    answerCorrect: false,
  });
});

test('matches factor lists and evaluates dual-input rational fields independently', () => {
  // Factor-list matching: product, reversed, comma, and "and"
  assert.equal(areFactorListExpressionsEqual('(x - 3)(x - 4)', '(x - 3)(x - 4)'), true);
  assert.equal(areFactorListExpressionsEqual('(x - 4)(x - 3)', '(x - 3)(x - 4)'), true);
  assert.equal(areFactorListExpressionsEqual('x - 3, x - 4', '(x - 3)(x - 4)'), true);
  assert.equal(areFactorListExpressionsEqual('(x - 4), (x - 3)', '(x - 3)(x - 4)'), true);
  assert.equal(areFactorListExpressionsEqual('x - 3 and x - 4', '(x - 3)(x - 4)'), true);
  assert.equal(areFactorListExpressionsEqual('(x - 3) and (x - 4)', '(x - 3)(x - 4)'), true);
  assert.equal(areFactorListExpressionsEqual('x + 3, x + 4', '(x - 3)(x - 4)'), false);
  assert.equal(areFactorListExpressionsEqual('(x + 3)(x + 4)', '(x - 3)(x - 4)'), false);
  assert.equal(areFactorListExpressionsEqual('x - 3', '(x - 3)(x - 4)'), false);
  assert.equal(areFactorListExpressionsEqual('x - 3, ', '(x - 3)(x - 4)'), false);

  // Numeric/rational parsing & unnormalized signs
  assert.equal(parseNumericOrRational('-10/1'), -10);
  assert.equal(parseNumericOrRational('24/1'), 24);
  assert.equal(parseNumericOrRational('4/-5'), -0.8);
  assert.equal(parseNumericOrRational('-3/-5'), 0.6);
  assert.equal(parseNumericOrRational('-1/0'), null);

  assert.deepEqual(evaluateDualInputAnswer('-10', '24', ' -10/1 ', '24/1'), {
    isCorrect: true,
    fieldACorrect: true,
    fieldBCorrect: true,
  });
  assert.deepEqual(evaluateDualInputAnswer('3/5', '-4/5', '-3/-5', '4/-5'), {
    isCorrect: true,
    fieldACorrect: true,
    fieldBCorrect: true,
  });
  assert.deepEqual(evaluateDualInputAnswer('7/2', '-9/2', '7/2', '9/2'), {
    isCorrect: false,
    fieldACorrect: true,
    fieldBCorrect: false,
  });
});

test('matches equivalent linear equations and evaluates equation-mode dual-input fields', () => {
  // Commutative and rearranged forms
  assert.equal(areLinearEquationsEqual('x + y = 16', 'x + y = 16'), true);
  assert.equal(areLinearEquationsEqual('y + x = 16', 'x + y = 16'), true);
  assert.equal(areLinearEquationsEqual('x + y - 16 = 0', 'x + y = 16'), true);
  assert.equal(areLinearEquationsEqual('16 = x + y', 'x + y = 16'), true);

  // Negated LHS - RHS rearrangement (e.g. y = 2x vs 2x - y = 0)
  assert.equal(areLinearEquationsEqual('2x = y', 'y = 2x'), true);
  assert.equal(areLinearEquationsEqual('2x - y = 0', 'y = 2x'), true);
  assert.equal(areLinearEquationsEqual('y - 2x = 0', 'y = 2x'), true);
  assert.equal(areLinearEquationsEqual('y − 2x = 0', 'y = 2x'), true);

  // Whitespace and thousands comma insensitivity
  assert.equal(areLinearEquationsEqual('3x + 6y = 3,900', '3x + 6y = 3900'), true);
  assert.equal(areLinearEquationsEqual('  3x+6y=3900  ', '3x + 6y = 3900'), true);

  // Reject wrong equation, scaled duplicate equation, or missing equals sign
  assert.equal(areLinearEquationsEqual('x + y = 8', 'x - y = 8'), false);
  assert.equal(areLinearEquationsEqual('3x + 6y = 3900', 'x + 2y = 1300'), false);
  assert.equal(areLinearEquationsEqual('x + y - 16', 'x + y = 16'), false);
  assert.equal(areLinearEquationsEqual('x = y = 16', 'x + y = 16'), false);

  // Dual-input equation mode preserves per-field feedback
  assert.deepEqual(
    evaluateDualInputAnswer(
      '3x + 6y = 3900',
      'x + 2y = 1300',
      '6y + 3x = 3,900',
      'x + 2y - 1300 = 0',
      undefined,
      undefined,
      'equation',
      'equation'
    ),
    { isCorrect: true, fieldACorrect: true, fieldBCorrect: true }
  );
  assert.deepEqual(
    evaluateDualInputAnswer(
      'x + y = 16',
      'x - y = 8',
      'y + x = 16',
      'x + y = 8',
      undefined,
      undefined,
      'equation',
      'equation'
    ),
    { isCorrect: false, fieldACorrect: true, fieldBCorrect: false }
  );
});

test('treats equivalent finite decimals and rational fractions as equal', () => {
  assert.equal(areAlgebraicExpressionsEqual('1.1', '11/10'), true);
  assert.equal(areAlgebraicExpressionsEqual('11/10', '1.1'), true);
  assert.equal(areAlgebraicExpressionsEqual('0.2', '1/5'), true);
  assert.equal(areAlgebraicExpressionsEqual('2/10', '0.2'), true);
  assert.equal(areAlgebraicExpressionsEqual('.2', '1/5'), true);
  assert.equal(areAlgebraicExpressionsEqual('43.80', '43.8'), true);
  assert.equal(areAlgebraicExpressionsEqual('43.8', '43.80'), true);
  assert.equal(areAlgebraicExpressionsEqual('219/5', '43.8'), true);
  assert.equal(areAlgebraicExpressionsEqual('₹43.80', '43.8', { unitSuffix: '₹' }), true);
  assert.equal(areAlgebraicExpressionsEqual('43.80 ₹', '43.8', { unitSuffix: '₹' }), true);
  assert.equal(areAlgebraicExpressionsEqual('1.2', '11/10'), false);

  assert.deepEqual(evaluateExpressionAnswer('43.8', '43.80', '₹'), {
    isCorrect: true,
    answerCorrect: true,
  });
  assert.deepEqual(evaluateExpressionAnswer('43.8', '219/5', '₹'), {
    isCorrect: true,
    answerCorrect: true,
  });
  assert.deepEqual(evaluateExpressionAnswer('0.2', '2/10'), {
    isCorrect: true,
    answerCorrect: true,
  });
  assert.deepEqual(evaluateDualInputAnswer('1.1', '0.2', '11/10', '1/5'), {
    isCorrect: true,
    fieldACorrect: true,
    fieldBCorrect: true,
  });
  assert.deepEqual(evaluateDualInputAnswer('1.1', '0.2', '1.10', '2/10'), {
    isCorrect: true,
    fieldACorrect: true,
    fieldBCorrect: true,
  });
});

test('supports order-insensitive dual-input pairs when unorderedPair is true', () => {
  // Ordered mode (default) rejects swapped values
  assert.deepEqual(evaluateDualInputAnswer('4', '2', '2', '4'), {
    isCorrect: false,
    fieldACorrect: false,
    fieldBCorrect: false,
  });

  // Unordered mode accepts either order and equivalent fractions
  assert.deepEqual(
    evaluateDualInputAnswer('4', '2', '4', '2', undefined, undefined, 'numeric', 'numeric', true),
    { isCorrect: true, fieldACorrect: true, fieldBCorrect: true }
  );
  assert.deepEqual(
    evaluateDualInputAnswer('4', '2', '2', '4', undefined, undefined, 'numeric', 'numeric', true),
    { isCorrect: true, fieldACorrect: true, fieldBCorrect: true }
  );
  assert.deepEqual(
    evaluateDualInputAnswer(
      '5',
      '-1/5',
      '1/-5',
      '5/1',
      undefined,
      undefined,
      'numeric',
      'numeric',
      true
    ),
    { isCorrect: true, fieldACorrect: true, fieldBCorrect: true }
  );

  // Duplicate entry matching only one distinct expected root is rejected with partial credit
  assert.deepEqual(
    evaluateDualInputAnswer('4', '2', '4', '4', undefined, undefined, 'numeric', 'numeric', true),
    { isCorrect: false, fieldACorrect: true, fieldBCorrect: false }
  );

  // Repeated expected root accepts (7, 7) and gives partial credit for (7, 3)
  assert.deepEqual(
    evaluateDualInputAnswer('7', '7', '7', '7', undefined, undefined, 'numeric', 'numeric', true),
    { isCorrect: true, fieldACorrect: true, fieldBCorrect: true }
  );
  assert.deepEqual(
    evaluateDualInputAnswer('7', '7', '3', '7', undefined, undefined, 'numeric', 'numeric', true),
    { isCorrect: false, fieldACorrect: false, fieldBCorrect: true }
  );
});

