/**
 * Multivariate algebraic expression normalizer, canonical polynomial equivalence
 * checker, and multi-type interactive exercise evaluator.
 */

const SUPERSCRIPT_MAP: Record<string, string> = {
  '⁰': '0',
  '¹': '1',
  '²': '2',
  '³': '3',
  '⁴': '4',
  '⁵': '5',
  '⁶': '6',
  '⁷': '7',
  '⁸': '8',
  '⁹': '9',
};

/**
 * Normalizes an algebraic expression into a consistent ASCII representation
 * (lowercase variables, ASCII minus signs, caret exponents, stripped whitespace).
 */
export function normalizeAlgebraicExpression(expr: string, unitSuffix?: string): string {
  if (!expr) return '';
  let s = expr.trim();

  // Optionally strip a trailing unit suffix (e.g., "3x + 2 m" -> "3x + 2", "14x units" -> "14x")
  if (unitSuffix) {
    const escapedUnit = unitSuffix.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const unitPattern =
      unitSuffix.toLowerCase() === 'units'
        ? /\s+units?$/i
        : new RegExp(`\\s+${escapedUnit}$`, 'i');
    s = s.replace(unitPattern, '').trim();
  }

  // Standardize unicode minus signs and dashes
  s = s.replace(/[\u2212\u2013\u2014]/g, '-');

  // Convert contiguous unicode superscript digits (e.g., x² or x¹²) into ^digits
  s = s.replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]+/g, (seq) => {
    const digits = Array.from(seq)
      .map((ch) => SUPERSCRIPT_MAP[ch] ?? '')
      .join('');
    return `^${digits}`;
  });

  // Remove explicit multiplication operators (*, ·, ×)
  s = s.replace(/[*·×]/g, '');

  // Strip all whitespace
  s = s.replace(/\s+/g, '');

  // Simplify sign combinations
  s = s.replace(/\+-/g, '-').replace(/-\+/g, '-').replace(/--/g, '+').replace(/\+\+/g, '+');

  return s.toLowerCase();
}

/**
 * Parses a multivariate polynomial (e.g., "x^2 - 2xy + y^2", "x - y", "b", "-3")
 * into a canonical Map<monomialKey, coefficient>.
 * Returns null if the expression contains unsupported syntax or invalid tokens.
 */
export function parseMultivariatePolynomial(
  expr: string,
  unitSuffix?: string
): Map<string, number> | null {
  const norm = normalizeAlgebraicExpression(expr, unitSuffix);
  if (!norm) return null;

  // Reject unbalanced or unsupported characters (only digits, a-z, +, -, ., ^)
  if (!/^[a-z0-9+\-.^]+$/.test(norm)) {
    return null;
  }

  // Split into signed terms on '+' or '-' (excluding sign immediately following '^')
  const terms: string[] = [];
  let current = '';
  for (let i = 0; i < norm.length; i++) {
    const ch = norm[i];
    if ((ch === '+' || ch === '-') && i > 0 && norm[i - 1] !== '^') {
      if (!current || current === '+' || current === '-') return null;
      terms.push(current);
      current = ch;
    } else {
      current += ch;
    }
  }
  if (!current || current === '+' || current === '-') return null;
  terms.push(current);

  const polyMap = new Map<string, number>();

  for (const rawTerm of terms) {
    let t = rawTerm;
    let sign = 1;
    if (t.startsWith('-')) {
      sign = -1;
      t = t.slice(1);
    } else if (t.startsWith('+')) {
      t = t.slice(1);
    }
    if (!t) return null;

    // Extract optional leading numeric coefficient (integer or decimal)
    const numMatch = t.match(/^(\d+(?:\.\d+)?)(.*)$/);
    let coeff = 1;
    let rest = t;

    if (numMatch) {
      coeff = Number(numMatch[1]);
      if (!Number.isFinite(coeff)) return null;
      rest = numMatch[2];
    }

    // Parse variable factors like "x", "x^2", "xy", "x^2y^3", "a", "b"
    const varPowers = new Map<string, number>();
    let idx = 0;
    while (idx < rest.length) {
      const varChar = rest[idx];
      if (varChar < 'a' || varChar > 'z') {
        return null;
      }
      idx++;

      let power = 1;
      if (idx < rest.length && rest[idx] === '^') {
        idx++;
        const expMatch = rest.slice(idx).match(/^(\d+)/);
        if (!expMatch) return null;
        power = Number(expMatch[1]);
        if (!Number.isFinite(power)) return null;
        idx += expMatch[1].length;
      }

      if (power > 0) {
        varPowers.set(varChar, (varPowers.get(varChar) || 0) + power);
      }
    }

    // Build canonical sorted monomial key (e.g., "x^1*y^1", "x^2", or "" for constant)
    const canonicalKey = Array.from(varPowers.entries())
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([v, p]) => `${v}^${p}`)
      .join('*');

    const signedCoeff = sign * coeff;
    polyMap.set(canonicalKey, (polyMap.get(canonicalKey) || 0) + signedCoeff);
  }

  // Prune zero-coefficient terms so "0", "0x", "x - x" all map to the empty Map
  for (const [key, val] of Array.from(polyMap.entries())) {
    if (Math.abs(val) < 1e-9) {
      polyMap.delete(key);
    }
  }

  return polyMap;
}

/**
 * Parses a numeric integer, decimal, or rational fraction (e.g., "51/8", "-269 / 27", "15")
 * into a finite number. Returns null if the expression is not a pure numeric/rational value.
 */
export function parseRationalNumber(expr: string, unitSuffix?: string): number | null {
  const norm = normalizeAlgebraicExpression(expr, unitSuffix);
  if (!norm) return null;

  // Match optional sign, integer/decimal numerator, optional "/denominator"
  const fracMatch = norm.match(/^([+-]?\d+(?:\.\d+)?)\/([+-]?\d+(?:\.\d+)?)$/);
  if (fracMatch) {
    const numerator = Number(fracMatch[1]);
    const denominator = Number(fracMatch[2]);
    if (!Number.isFinite(numerator) || !Number.isFinite(denominator) || denominator === 0) {
      return null;
    }
    return numerator / denominator;
  }

  return null;
}

/**
 * Compares two algebraic expressions for mathematical equivalence.
 * Supports:
 * - Arbitrary whitespace and Unicode minus signs
 * - Caret exponents (`x^3`) and Unicode superscripts (`x³`)
 * - Commutative term ordering (`3x + 2` === `2 + 3x`, `x - y` === `-y + x`)
 * - Multivariate monomial commutativity (`2xy` === `2yx`)
 * - Rational fractions (`51/8` === `51 / 8`, `269/27` === `269 / 27`)
 * - Optional trailing unit stripping (`3x + 2 m` === `3x + 2` when unitSuffix is `m`)
 */
export function areAlgebraicExpressionsEqual(
  userExpr: string,
  expectedExpr: string,
  options?: { unitSuffix?: string }
): boolean {
  const normUser = normalizeAlgebraicExpression(userExpr, options?.unitSuffix);
  const normExpected = normalizeAlgebraicExpression(expectedExpr, options?.unitSuffix);
  if (!normUser || !normExpected) return false;

  // Handle rational fraction equivalence (e.g., "51 / 8" vs "51/8", "-2/4" vs "-1/2")
  // and always reject invalid zero-denominator fractions even when strings match literally.
  if (normUser.includes('/') || normExpected.includes('/')) {
    const expFrac = parseRationalNumber(expectedExpr, options?.unitSuffix);
    const userFrac = parseRationalNumber(userExpr, options?.unitSuffix);
    if (expFrac === null || userFrac === null) {
      return false;
    }
    return Math.abs(userFrac - expFrac) < 1e-9;
  }

  if (normUser === normExpected) return true;

  const mapUser = parseMultivariatePolynomial(userExpr, options?.unitSuffix);
  const mapExpected = parseMultivariatePolynomial(expectedExpr, options?.unitSuffix);

  if (!mapUser || !mapExpected) {
    return normUser === normExpected;
  }

  if (mapUser.size !== mapExpected.size) return false;
  for (const [key, val] of Array.from(mapExpected.entries())) {
    if (Math.abs((mapUser.get(key) || 0) - val) > 1e-9) {
      return false;
    }
  }
  return true;
}

export type ExerciseAttemptInput =
  | { questionType: 'division'; quotient: string; remainder: string }
  | { questionType: 'prove-division'; quotient: string; remainder: string }
  | { questionType: 'expression'; answer: string }
  | { questionType: 'verify-boolean'; choice: 'yes' | 'no' | null; remainder: string }
  | { questionType: 'mcq'; selectedOptionId: string | null };

export interface ExerciseEvaluationResult {
  isCorrect: boolean;
  quotientCorrect?: boolean;
  remainderCorrect?: boolean;
  answerCorrect?: boolean;
  choiceCorrect?: boolean;
}

export function evaluateDivisionOrProof(
  expectedQuotient: string,
  expectedRemainder: string,
  userQuotient: string,
  userRemainder: string
): ExerciseEvaluationResult {
  const quotientCorrect = areAlgebraicExpressionsEqual(userQuotient, expectedQuotient);
  const remainderCorrect = areAlgebraicExpressionsEqual(userRemainder, expectedRemainder);
  return {
    isCorrect: quotientCorrect && remainderCorrect,
    quotientCorrect,
    remainderCorrect,
  };
}

export function evaluateExpressionAnswer(
  expectedAnswer: string,
  userAnswer: string,
  unitSuffix?: string
): ExerciseEvaluationResult {
  const answerCorrect = areAlgebraicExpressionsEqual(userAnswer, expectedAnswer, { unitSuffix });
  return {
    isCorrect: answerCorrect,
    answerCorrect,
  };
}

export function evaluateBooleanVerification(
  expectedChoice: 'yes' | 'no',
  expectedRemainder: string,
  userChoice: 'yes' | 'no' | null,
  userRemainder: string
): ExerciseEvaluationResult {
  const choiceCorrect = userChoice === expectedChoice;
  const remainderCorrect = areAlgebraicExpressionsEqual(userRemainder, expectedRemainder);
  return {
    isCorrect: choiceCorrect && remainderCorrect,
    choiceCorrect,
    remainderCorrect,
  };
}

export function evaluateMcqAnswer(
  correctOptionId: string,
  selectedOptionId: string | null
): ExerciseEvaluationResult {
  const choiceCorrect = Boolean(selectedOptionId && selectedOptionId === correctOptionId);
  return {
    isCorrect: choiceCorrect,
    choiceCorrect,
  };
}
