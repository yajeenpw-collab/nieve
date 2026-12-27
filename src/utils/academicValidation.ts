import { Grade, GradeGroup } from '../types/academic';

const VALID_GRADE_GROUPS: ReadonlySet<GradeGroup> = new Set<GradeGroup>([
  'primary',
  'middle',
  'secondary',
  'higher-secondary',
]);

/**
 * Runtime type guard for persisted Grade records read from localStorage.
 */
export function isValidGrade(value: unknown): value is Grade {
  if (!value || typeof value !== 'object') return false;
  const candidate = value as Record<string, unknown>;
  return (
    typeof candidate.id === 'string' &&
    candidate.id.trim().length > 0 &&
    typeof candidate.name === 'string' &&
    candidate.name.trim().length > 0 &&
    typeof candidate.description === 'string' &&
    typeof candidate.level === 'number' &&
    Number.isFinite(candidate.level) &&
    typeof candidate.group === 'string' &&
    VALID_GRADE_GROUPS.has(candidate.group as GradeGroup)
  );
}

/**
 * Legacy stable chapter IDs preserved for existing localStorage progress
 * and textbook content registries.
 */
const LEGACY_CHAPTER_IDS: Record<string, string> = {
  'cgbse-g10-math::Polynomials': 'cgbse-g10-math-c1',
  'cgbse-g10-math::Linear Equation in two variables': 'cgbse-g10-math-c2',
  'cgbse-g10-math::Quadratic Equation in one variable': 'cgbse-g10-math-c3',
  'cgbse-g10-math::Arithmetic Progression': 'cgbse-g10-math-c4',
  'cgbse-g10-math::Ratio and Proportion': 'cgbse-g10-math-c5',
  'cgbse-g10-math::Co-Ordinate Geometry': 'cgbse-g10-math-c6',
  'cgbse-g10-math::Graph': 'cgbse-g10-math-c7',
  'cgbse-g10-math::Banking and Taxation': 'cgbse-g10-math-c8',
  'cgbse-g10-math::Trigonometric Equations and Identities': 'cgbse-g10-math-c9',
  'cgbse-g10-math::Height and Distance: Trigonometrical Applications': 'cgbse-g10-math-c10',
  'cgbse-g10-math::Similarity in Geometrical Shapes': 'cgbse-g10-math-c11',
  'cgbse-g10-math::Circle and Tangents': 'cgbse-g10-math-c12',
  'cgbse-g10-math::Geometrical Constructions': 'cgbse-g10-math-c13',
  'cgbse-g10-math::Proof of Mathematical Statements': 'cgbse-g10-math-c14',
  'cgbse-g10-math::Surface Area and Volume of Solids': 'cgbse-g10-math-c15',
  'cgbse-g10-math::Data Analysis': 'cgbse-g10-math-c16',
  'cgbse-g10-hin::चंद्रगहना से लौटती बेर': 'cgbse-g10-hin-c1',
};

/**
 * Deterministic FNV-1a 32-bit hash for stable Unicode-safe chapter slugs.
 */
function fnv1aHash(input: string): string {
  let hash = 0x811c9dc5;
  for (let i = 0; i < input.length; i++) {
    hash ^= input.charCodeAt(i);
    hash = Math.imul(hash, 0x01000193);
  }
  return (hash >>> 0).toString(36);
}

/**
 * Generates a deterministic, order-independent chapter ID from (subjectId, chapterName).
 * Preserves legacy IDs for already-shipped interactive modules and supports Unicode titles.
 */
export function buildStableChapterId(subjectId: string, chapterName: string): string {
  const normalizedName = chapterName.trim();
  const legacyKey = `${subjectId}::${normalizedName}`;
  if (LEGACY_CHAPTER_IDS[legacyKey]) {
    return LEGACY_CHAPTER_IDS[legacyKey];
  }

  const asciiSlug = normalizedName
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 40);

  const hash = fnv1aHash(normalizedName);
  return asciiSlug ? `${subjectId}-${asciiSlug}-${hash}` : `${subjectId}-ch-${hash}`;
}
