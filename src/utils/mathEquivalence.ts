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
  // or a leading/trailing currency symbol (e.g., "₹43.80" -> "43.80")
  if (unitSuffix) {
    const escapedUnit = unitSuffix.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const unitPattern =
      unitSuffix === '₹'
        ? /(?:^₹\s*|\s*₹$)/g
        : unitSuffix === '%'
        ? /\s*%$/
        : unitSuffix === '°'
        ? /\s*°$/
        : unitSuffix.toLowerCase() === 'units'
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
 * Parses a numeric integer, decimal, or rational fraction (e.g., "51/8", "-269 / 27", "4/-5", "-3/-5", "-10")
 * into a finite number. Returns null if the expression is not a pure numeric/rational value or divides by 0.
 */
export function parseRationalNumber(expr: string, unitSuffix?: string): number | null {
  const norm = normalizeAlgebraicExpression(expr, unitSuffix);
  if (!norm) return null;

  // Match optional sign, integer/decimal numerator, "/denominator"
  const fracMatch = norm.match(
    /^([+-]?(?:\d+(?:\.\d+)?|\.\d+))\/([+-]?(?:\d+(?:\.\d+)?|\.\d+))$/
  );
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
 * Parses an integer, decimal, or rational fraction (e.g. "-10", "24", "-10/1", "4/-5", "-3/-5", "1.1", "43.80")
 * into a finite number. Rejects non-numeric expressions and division by zero.
 */
export function parseNumericOrRational(expr: string, unitSuffix?: string): number | null {
  const norm = normalizeAlgebraicExpression(expr, unitSuffix);
  if (!norm) return null;

  if (norm.includes('/')) {
    return parseRationalNumber(expr, unitSuffix);
  }

  if (/^[+-]?(?:\d+(?:\.\d+)?|\.\d+)$/.test(norm)) {
    const value = Number(norm);
    return Number.isFinite(value) ? value : null;
  }

  return null;
}

/**
 * Parses an algebraic polynomial optionally divided by a single non-zero numeric constant,
 * or with a leading numeric fraction coefficient (e.g., "xy/2", "(x*y)/2", "0.5xy", "(1/2)xy").
 * Returns null if the expression contains variable denominators or unsupported syntax.
 */
function parsePolynomialWithConstantDivisor(
  expr: string,
  unitSuffix?: string
): Map<string, number> | null {
  const norm = normalizeAlgebraicExpression(expr, unitSuffix);
  if (!norm) return null;

  // Reject division by zero
  if (/[+-]?\d+(?:\.\d+)?\/[+-]?0(?:\.0+)?(?![0-9.])/.test(norm)) {
    return null;
  }

  // Case 1: no '/' -> standard polynomial
  if (!norm.includes('/')) {
    return parseMultivariatePolynomial(norm);
  }

  // Case 2: leading numeric fraction multiplier e.g. (1/2)xy or 1/2xy
  const leadFracParens = norm.match(/^\(([+-]?\d+(?:\.\d+)?)\/([+-]?\d+(?:\.\d+)?)\)(.+)$/);
  if (leadFracParens) {
    const num = Number(leadFracParens[1]);
    const den = Number(leadFracParens[2]);
    if (!Number.isFinite(num) || !Number.isFinite(den) || den === 0) return null;
    const basePoly = parseMultivariatePolynomial(leadFracParens[3]);
    if (!basePoly) return null;
    const scaled = new Map<string, number>();
    for (const [k, v] of Array.from(basePoly.entries())) {
      scaled.set(k, v * (num / den));
    }
    return scaled;
  }

  // Case 3: single '/' splitting numerator / non-zero numeric constant (optional outer parens on numerator)
  const slashIdx = norm.indexOf('/');
  if (slashIdx === -1 || norm.indexOf('/', slashIdx + 1) !== -1) {
    return null;
  }

  let numerator = norm.slice(0, slashIdx);
  const denominator = norm.slice(slashIdx + 1);
  if (!/^[+-]?\d+(?:\.\d+)?$/.test(denominator)) {
    return null;
  }
  const divisor = Number(denominator);
  if (!Number.isFinite(divisor) || divisor === 0) {
    return null;
  }

  if (numerator.startsWith('(') && numerator.endsWith(')')) {
    const inner = numerator.slice(1, -1);
    if (!inner.includes('(') && !inner.includes(')')) {
      numerator = inner;
    }
  }

  const basePoly = parseMultivariatePolynomial(numerator);
  if (!basePoly) return null;

  const scaled = new Map<string, number>();
  for (const [k, v] of Array.from(basePoly.entries())) {
    scaled.set(k, v / divisor);
  }
  return scaled;
}

/**
 * Compares two algebraic expressions for mathematical equivalence.
 * Supports:
 * - Arbitrary whitespace and Unicode minus signs
 * - Caret exponents (`x^3`) and Unicode superscripts (`x³`)
 * - Commutative term ordering (`3x + 2` === `2 + 3x`, `x - y` === `-y + x`)
 * - Multivariate monomial commutativity (`2xy` === `2yx`)
 * - Rational fractions and equivalent finite decimals (`51/8` === `51 / 8`, `1.1` === `11/10`, `43.8` === `43.80`)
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

  // Handle rational/numeric equivalence (e.g., "51 / 8" vs "51/8", "1.1" vs "11/10", "43.8" vs "43.80")
  // and always reject invalid zero-denominator fractions even when strings match literally.
  if (normUser.includes('/') || normExpected.includes('/')) {
    const expNum = parseNumericOrRational(expectedExpr, options?.unitSuffix);
    const userNum = parseNumericOrRational(userExpr, options?.unitSuffix);
    if (expNum !== null && userNum !== null) {
      return Math.abs(userNum - expNum) < 1e-9;
    }
    // Reject invalid zero-denominator numeric fractions even when strings match literally
    if (/[+-]?\d+(?:\.\d+)?\/[+-]?0(?:\.0+)?(?![0-9.])/.test(normUser)) {
      return false;
    }
    if (/[a-z]/.test(normExpected)) {
      if (normUser === normExpected) return true;
      const polyUser = parsePolynomialWithConstantDivisor(userExpr, options?.unitSuffix);
      const polyExpected = parsePolynomialWithConstantDivisor(expectedExpr, options?.unitSuffix);
      if (polyUser && polyExpected) {
        if (polyUser.size !== polyExpected.size) return false;
        for (const [key, val] of Array.from(polyExpected.entries())) {
          if (Math.abs((polyUser.get(key) || 0) - val) > 1e-9) {
            return false;
          }
        }
        return true;
      }
      return false;
    }
    return false;
  }

  const directUserNum = parseNumericOrRational(userExpr, options?.unitSuffix);
  const directExpNum = parseNumericOrRational(expectedExpr, options?.unitSuffix);
  if (directUserNum !== null && directExpNum !== null) {
    return Math.abs(directUserNum - directExpNum) < 1e-9;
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

export interface ParsedFactoredForm {
  coeff: number;
  factors: string[];
}

function getMonomialTotalDegree(monomialKey: string): number {
  if (!monomialKey) return 0;
  return monomialKey.split('*').reduce((sum, part) => {
    const [, powStr] = part.split('^');
    return sum + (powStr ? Number(powStr) : 1);
  }, 0);
}

function canonicalizeFactorPolynomial(polyMap: Map<string, number>): {
  sign: number;
  key: string;
} | null {
  if (polyMap.size === 0) return null;

  const entries = Array.from(polyMap.entries()).sort(([keyA], [keyB]) => {
    const degDiff = getMonomialTotalDegree(keyB) - getMonomialTotalDegree(keyA);
    if (degDiff !== 0) return degDiff;
    return keyA.localeCompare(keyB);
  });

  const leadingCoeff = entries[0][1];
  const sign = leadingCoeff < 0 ? -1 : 1;

  const key = entries
    .map(([mono, rawCoeff]) => {
      const normalizedCoeff = sign * rawCoeff;
      const rounded = Math.abs(normalizedCoeff) < 1e-9 ? 0 : Number(normalizedCoeff.toFixed(9));
      return `${rounded}:${mono}`;
    })
    .join('|');

  return { sign, key };
}

/**
 * Parses a factored algebraic expression into a scalar coefficient and a sorted list
 * of canonical parenthesized factors (e.g., "12(x - 1)^2" -> { coeff: 12, factors: ["1:x^1|-1:", "1:x^1|-1:"] }).
 *
 * Intentionally rejects unfactored polynomials (no parenthesized factors) and
 * expressions with stray top-level addition/subtraction outside parentheses.
 */
export function parseFactoredForm(expr: string): ParsedFactoredForm | null {
  const norm = normalizeAlgebraicExpression(expr);
  if (!norm) return null;

  if (!/^[a-z0-9+\-.^()]+$/.test(norm)) {
    return null;
  }

  let idx = 0;
  let coeff = 1;
  const factors: string[] = [];

  // Optional leading sign before the first scalar or factor group
  if (norm[idx] === '-') {
    coeff = -1;
    idx++;
  } else if (norm[idx] === '+') {
    idx++;
  }

  while (idx < norm.length) {
    // Optional numeric scalar factor (e.g. "12" in "12(x-1)^2")
    const numMatch = norm.slice(idx).match(/^(\d+(?:\.\d+)?)/);
    if (numMatch) {
      const scalar = Number(numMatch[1]);
      if (!Number.isFinite(scalar)) return null;
      coeff *= scalar;
      idx += numMatch[1].length;
      if (idx >= norm.length) break;
    }

    // Every remaining component must be a parenthesized factor group "(...)" with optional "^k"
    if (norm[idx] !== '(') {
      return null;
    }

    const closeIdx = norm.indexOf(')', idx + 1);
    if (closeIdx === -1) return null;

    const inner = norm.slice(idx + 1, closeIdx);
    // Reject nested parentheses inside a factor group
    if (!inner || inner.includes('(')) return null;

    const polyMap = parseMultivariatePolynomial(inner);
    if (!polyMap) return null;

    const canonical = canonicalizeFactorPolynomial(polyMap);
    if (!canonical) return null;

    idx = closeIdx + 1;

    // Optional positive integer exponent on the factor group (e.g., "(x+1)^2")
    let exponent = 1;
    if (idx < norm.length && norm[idx] === '^') {
      idx++;
      const expMatch = norm.slice(idx).match(/^(\d+)/);
      if (!expMatch) return null;
      exponent = Number(expMatch[1]);
      if (!Number.isInteger(exponent) || exponent < 1 || exponent > 12) return null;
      idx += expMatch[1].length;
    }

    for (let k = 0; k < exponent; k++) {
      coeff *= canonical.sign;
      factors.push(canonical.key);
    }
  }

  // Must contain at least one parenthesized factor group so unfactored polynomials are rejected
  if (factors.length === 0) {
    return null;
  }

  factors.sort();
  return { coeff, factors };
}

/**
 * Compares two factored expressions strictly by their canonical factor decomposition.
 * - Ignores whitespace, Unicode minus signs, and `^` vs Unicode superscripts (`²`).
 * - Allows commutative factor order: `(x + 1)(x - 4)` === `(x - 4)(x + 1)`.
 * - Allows commutative term order inside factors: `(4 + x)` === `(x + 4)`.
 * - Treats repeated-factor powers and expanded factor pairs as equal: `(x + 1)^2` === `(x + 1)(x + 1)`.
 * - Does NOT expand polynomials, so unfactored inputs like `x^2 - 3x - 4` are rejected.
 */
export function areFactoredExpressionsEqual(userExpr: string, expectedExpr: string): boolean {
  const userParsed = parseFactoredForm(userExpr);
  const expectedParsed = parseFactoredForm(expectedExpr);
  if (!userParsed || !expectedParsed) return false;

  if (Math.abs(userParsed.coeff - expectedParsed.coeff) > 1e-9) {
    return false;
  }

  if (userParsed.factors.length !== expectedParsed.factors.length) {
    return false;
  }

  return userParsed.factors.every((factor, index) => factor === expectedParsed.factors[index]);
}

/**
 * Matches a pair/list of polynomial factors written either as a product
 * (e.g. `(x - 3)(x - 4)` in either order) OR separated by a comma or `and`
 * (e.g. `x - 3, x - 4`, `(x - 3), (x - 4)`, `x - 3 and x - 4`).
 * Rejects wrong signs, missing factors, or unfactored polynomials.
 */
export function areFactorListExpressionsEqual(userExpr: string, expectedExpr: string): boolean {
  if (!userExpr || !expectedExpr) return false;

  if (areFactoredExpressionsEqual(userExpr, expectedExpr)) {
    return true;
  }

  const trimmed = userExpr.trim();
  const parts = trimmed.includes(',')
    ? trimmed.split(',')
    : /\band\b/i.test(trimmed)
    ? trimmed.split(/\band\b/i)
    : null;

  if (!parts || parts.length < 2) {
    return false;
  }

  const wrappedParts: string[] = [];
  for (const rawPart of parts) {
    const part = rawPart.trim();
    if (!part) return false;

    const alreadyWrapped =
      part.startsWith('(') &&
      part.endsWith(')') &&
      part.indexOf(')', 1) === part.length - 1;
    wrappedParts.push(alreadyWrapped ? part : `(${part})`);
  }

  return areFactoredExpressionsEqual(wrappedParts.join(''), expectedExpr);
}

export type ExerciseAttemptInput =
  | { questionType: 'division'; quotient: string; remainder: string }
  | { questionType: 'prove-division'; quotient: string; remainder: string }
  | { questionType: 'expression'; answer: string }
  | { questionType: 'dual-input'; valueA: string; valueB: string }
  | { questionType: 'verify-boolean'; choice: 'yes' | 'no' | null; remainder: string }
  | { questionType: 'mcq'; selectedOptionId: string | null };

export interface ExerciseEvaluationResult {
  isCorrect: boolean;
  quotientCorrect?: boolean;
  remainderCorrect?: boolean;
  answerCorrect?: boolean;
  fieldACorrect?: boolean;
  fieldBCorrect?: boolean;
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
  unitSuffix?: string,
  matchMode: 'algebraic' | 'factored' | 'factor-list' | 'equation' = 'algebraic'
): ExerciseEvaluationResult {
  const answerCorrect =
    matchMode === 'factored'
      ? areFactoredExpressionsEqual(userAnswer, expectedAnswer)
      : matchMode === 'factor-list'
      ? areFactorListExpressionsEqual(userAnswer, expectedAnswer)
      : matchMode === 'equation'
      ? areLinearEquationsEqual(userAnswer, expectedAnswer)
      : areAlgebraicExpressionsEqual(userAnswer, expectedAnswer, { unitSuffix });
  return {
    isCorrect: answerCorrect,
    answerCorrect,
  };
}

/**
 * Compares two linear equations of the form `LHS = RHS` by normalizing `(LHS - RHS)`
 * using multivariate polynomial equivalence, allowing equivalent rearrangements
 * (e.g., `x + y = 16` == `y + x = 16` == `x + y - 16 = 0`; `y = 2x` == `2x = y` == `2x - y = 0`).
 * Preserves coefficient scaling so `3x + 6y = 3900` stays distinct from `x + 2y = 1300`.
 */
export function areLinearEquationsEqual(userExpr: string, expectedExpr: string): boolean {
  if (!userExpr || !expectedExpr) return false;

  const sanitizeEquation = (raw: string): [string, string] | null => {
    // Strip thousands commas inside numbers (e.g., "3,900" -> "3900")
    const cleaned = raw.trim().replace(/(\d),(?=\d{3}\b)/g, '$1');
    const parts = cleaned.split('=');
    if (parts.length !== 2) return null;
    const lhs = parts[0].trim();
    const rhs = parts[1].trim();
    if (!lhs || !rhs) return null;
    return [lhs, rhs];
  };

  const userSides = sanitizeEquation(userExpr);
  const expSides = sanitizeEquation(expectedExpr);
  if (!userSides || !expSides) return false;

  const buildDiffMap = (lhs: string, rhs: string): Map<string, number> | null => {
    const lhsMap = parseMultivariatePolynomial(lhs);
    const rhsMap = parseMultivariatePolynomial(rhs);
    if (!lhsMap || !rhsMap) return null;

    const diff = new Map<string, number>();
    for (const [k, v] of Array.from(lhsMap.entries())) {
      diff.set(k, (diff.get(k) || 0) + v);
    }
    for (const [k, v] of Array.from(rhsMap.entries())) {
      diff.set(k, (diff.get(k) || 0) - v);
    }
    for (const [k, v] of Array.from(diff.entries())) {
      if (Math.abs(v) < 1e-9) diff.delete(k);
    }
    return diff;
  };

  const userDiff = buildDiffMap(userSides[0], userSides[1]);
  const expDiff = buildDiffMap(expSides[0], expSides[1]);
  if (!userDiff || !expDiff || expDiff.size === 0 || userDiff.size !== expDiff.size) {
    return false;
  }

  let matchesPositive = true;
  let matchesNegative = true;
  for (const [key, expVal] of Array.from(expDiff.entries())) {
    const userVal = userDiff.get(key) || 0;
    if (Math.abs(userVal - expVal) > 1e-9) matchesPositive = false;
    if (Math.abs(userVal + expVal) > 1e-9) matchesNegative = false;
  }

  return matchesPositive || matchesNegative;
}

function areDualFieldValuesEqual(
  userVal: string,
  expectedVal: string,
  unitSuffix?: string,
  mode: 'numeric' | 'equation' = 'numeric'
): boolean {
  if (mode === 'equation') {
    return areLinearEquationsEqual(userVal, expectedVal);
  }
  const userNum = parseNumericOrRational(userVal, unitSuffix);
  const expNum = parseNumericOrRational(expectedVal, unitSuffix);
  if (userNum !== null && expNum !== null) {
    return Math.abs(userNum - expNum) < 1e-9;
  }
  if (userVal.includes('/') || expectedVal.includes('/')) {
    return false;
  }
  return areAlgebraicExpressionsEqual(userVal, expectedVal, { unitSuffix });
}

export function evaluateDualInputAnswer(
  expectedA: string,
  expectedB: string,
  userA: string,
  userB: string,
  unitSuffixA?: string,
  unitSuffixB?: string,
  modeA: 'numeric' | 'equation' = 'numeric',
  modeB: 'numeric' | 'equation' = 'numeric',
  unorderedPair: boolean = false
): ExerciseEvaluationResult {
  if (unorderedPair) {
    const directA = areDualFieldValuesEqual(userA, expectedA, unitSuffixA, modeA);
    const directB = areDualFieldValuesEqual(userB, expectedB, unitSuffixB, modeB);
    if (directA && directB) {
      return { isCorrect: true, fieldACorrect: true, fieldBCorrect: true };
    }

    const swappedA = areDualFieldValuesEqual(userA, expectedB, unitSuffixB, modeB);
    const swappedB = areDualFieldValuesEqual(userB, expectedA, unitSuffixA, modeA);
    if (swappedA && swappedB) {
      return { isCorrect: true, fieldACorrect: true, fieldBCorrect: true };
    }

    const aMatchesAny = directA || swappedA;
    const bMatchesAny = directB || swappedB;
    if (aMatchesAny && bMatchesAny) {
      // Both entered fields matched the same expected root (e.g. expected 4, 2; entered 4, 4)
      return { isCorrect: false, fieldACorrect: true, fieldBCorrect: false };
    }
    return {
      isCorrect: false,
      fieldACorrect: aMatchesAny,
      fieldBCorrect: bMatchesAny,
    };
  }

  const fieldACorrect = areDualFieldValuesEqual(userA, expectedA, unitSuffixA, modeA);
  const fieldBCorrect = areDualFieldValuesEqual(userB, expectedB, unitSuffixB, modeB);
  return {
    isCorrect: fieldACorrect && fieldBCorrect,
    fieldACorrect,
    fieldBCorrect,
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
