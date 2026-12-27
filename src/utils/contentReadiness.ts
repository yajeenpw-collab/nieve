import { BoardType } from '../context/UserPreferencesContext';

export type ReadinessKind = 'exercises' | 'textbook-qa' | 'lessons';

export interface LiveChapterRecord {
  board: BoardType;
  gradeId: string;
  subjectId: string;
  chapterId: string;
  readyLabel: string;
  kind: ReadinessKind;
  readyExerciseIds?: readonly string[];
}

export interface ChapterReadiness {
  status: 'ready' | 'coming-soon';
  isReady: boolean;
  label: string;
  kind: ReadinessKind | null;
}

export interface SubjectReadiness {
  status: 'ready' | 'syllabus-only' | 'coming-soon';
  isReady: boolean;
  readyChapterCount: number;
  label: string;
}

export interface GradeReadiness {
  status: 'ready' | 'syllabus-listed' | 'coming-soon';
  hasLiveContent: boolean;
  readyChapterCount: number;
  readySubjectCount: number;
  label: string;
}

/**
 * Single source of truth for chapters with live authored study content.
 * Adding a new chapter record here automatically updates readiness indicators
 * across Home, Classes, Subjects, and Chapters while maintaining strict board isolation.
 */
export const LIVE_CHAPTER_REGISTRY: readonly LiveChapterRecord[] = [
  {
    board: 'cgbse',
    gradeId: 'cgbse-g10',
    subjectId: 'cgbse-g10-math',
    chapterId: 'cgbse-g10-math-c1',
    readyLabel: '4 Exercises',
    kind: 'exercises',
    readyExerciseIds: [
      'cgbse-g10-math-c1-ex1',
      'cgbse-g10-math-c1-ex2',
      'cgbse-g10-math-c1-ex3',
      'cgbse-g10-math-c1-ex4',
    ],
  },
  {
    board: 'cgbse',
    gradeId: 'cgbse-g10',
    subjectId: 'cgbse-g10-math',
    chapterId: 'cgbse-g10-math-c2',
    readyLabel: '3 Exercises',
    kind: 'exercises',
    readyExerciseIds: [
      'cgbse-g10-math-c2-ex1',
      'cgbse-g10-math-c2-ex2',
      'cgbse-g10-math-c2-ex3',
    ],
  },
  {
    board: 'cgbse',
    gradeId: 'cgbse-g10',
    subjectId: 'cgbse-g10-math',
    chapterId: 'cgbse-g10-math-c3',
    readyLabel: '5 Exercises',
    kind: 'exercises',
    readyExerciseIds: [
      'cgbse-g10-math-c3-ex1',
      'cgbse-g10-math-c3-ex2',
      'cgbse-g10-math-c3-ex3',
      'cgbse-g10-math-c3-ex4',
      'cgbse-g10-math-c3-ex5',
    ],
  },
  {
    board: 'cgbse',
    gradeId: 'cgbse-g10',
    subjectId: 'cgbse-g10-math',
    chapterId: 'cgbse-g10-math-c4',
    readyLabel: '3 Exercises',
    kind: 'exercises',
    readyExerciseIds: [
      'cgbse-g10-math-c4-ex1',
      'cgbse-g10-math-c4-ex2',
      'cgbse-g10-math-c4-ex3',
    ],
  },
  {
    board: 'cgbse',
    gradeId: 'cgbse-g10',
    subjectId: 'cgbse-g10-math',
    chapterId: 'cgbse-g10-math-c5',
    readyLabel: '3 Exercises',
    kind: 'exercises',
    readyExerciseIds: [
      'cgbse-g10-math-c5-ex1',
      'cgbse-g10-math-c5-ex2',
      'cgbse-g10-math-c5-ex3',
    ],
  },
  {
    board: 'cgbse',
    gradeId: 'cgbse-g10',
    subjectId: 'cgbse-g10-math',
    chapterId: 'cgbse-g10-math-c6',
    readyLabel: '3 Exercises',
    kind: 'exercises',
    readyExerciseIds: [
      'cgbse-g10-math-c6-ex1',
      'cgbse-g10-math-c6-ex2',
      'cgbse-g10-math-c6-ex3',
    ],
  },
  {
    board: 'cgbse',
    gradeId: 'cgbse-g10',
    subjectId: 'cgbse-g10-math',
    chapterId: 'cgbse-g10-math-c7',
    readyLabel: '1 Exercise',
    kind: 'exercises',
    readyExerciseIds: ['cgbse-g10-math-c7-ex1'],
  },
  {
    board: 'cgbse',
    gradeId: 'cgbse-g10',
    subjectId: 'cgbse-g10-math',
    chapterId: 'cgbse-g10-math-c8',
    readyLabel: '2 Exercises',
    kind: 'exercises',
    readyExerciseIds: ['cgbse-g10-math-c8-ex1', 'cgbse-g10-math-c8-ex2'],
  },
  {
    board: 'cgbse',
    gradeId: 'cgbse-g10',
    subjectId: 'cgbse-g10-math',
    chapterId: 'cgbse-g10-math-c9',
    readyLabel: '3 Exercises',
    kind: 'exercises',
    readyExerciseIds: [
      'cgbse-g10-math-c9-ex1',
      'cgbse-g10-math-c9-ex2',
      'cgbse-g10-math-c9-ex3',
    ],
  },
  {
    board: 'cgbse',
    gradeId: 'cgbse-g10',
    subjectId: 'cgbse-g10-math',
    chapterId: 'cgbse-g10-math-c10',
    readyLabel: '1 Exercise',
    kind: 'exercises',
    readyExerciseIds: ['cgbse-g10-math-c10-ex1'],
  },
  {
    board: 'cgbse',
    gradeId: 'cgbse-g10',
    subjectId: 'cgbse-g10-math',
    chapterId: 'cgbse-g10-math-c11',
    readyLabel: '5 Exercises',
    kind: 'exercises',
    readyExerciseIds: [
      'cgbse-g10-math-c11-ex1',
      'cgbse-g10-math-c11-ex2',
      'cgbse-g10-math-c11-ex3',
      'cgbse-g10-math-c11-ex4',
      'cgbse-g10-math-c11-ex5',
    ],
  },
  {
    board: 'cgbse',
    gradeId: 'cgbse-g10',
    subjectId: 'cgbse-g10-math',
    chapterId: 'cgbse-g10-math-c12',
    readyLabel: '5 Exercises',
    kind: 'exercises',
    readyExerciseIds: [
      'cgbse-g10-math-c12-ex1',
      'cgbse-g10-math-c12-ex2',
      'cgbse-g10-math-c12-ex3',
      'cgbse-g10-math-c12-ex4',
      'cgbse-g10-math-c12-ex5',
    ],
  },
  {
    board: 'cgbse',
    gradeId: 'cgbse-g10',
    subjectId: 'cgbse-g10-math',
    chapterId: 'cgbse-g10-math-c13',
    readyLabel: '3 Exercises',
    kind: 'exercises',
    readyExerciseIds: [
      'cgbse-g10-math-c13-ex1',
      'cgbse-g10-math-c13-ex2',
      'cgbse-g10-math-c13-ex3',
    ],
  },
  {
    board: 'cgbse',
    gradeId: 'cgbse-g10',
    subjectId: 'cgbse-g10-math',
    chapterId: 'cgbse-g10-math-c14',
    readyLabel: '3 Exercises',
    kind: 'exercises',
    readyExerciseIds: [
      'cgbse-g10-math-c14-ex1',
      'cgbse-g10-math-c14-ex2',
      'cgbse-g10-math-c14-ex3',
    ],
  },
  {
    board: 'cgbse',
    gradeId: 'cgbse-g10',
    subjectId: 'cgbse-g10-math',
    chapterId: 'cgbse-g10-math-c15',
    readyLabel: '5 Exercises',
    kind: 'exercises',
    readyExerciseIds: [
      'cgbse-g10-math-c15-ex1',
      'cgbse-g10-math-c15-ex2',
      'cgbse-g10-math-c15-ex3',
      'cgbse-g10-math-c15-ex4',
      'cgbse-g10-math-c15-ex5',
    ],
  },
  {
    board: 'cgbse',
    gradeId: 'cgbse-g10',
    subjectId: 'cgbse-g10-math',
    chapterId: 'cgbse-g10-math-c16',
    readyLabel: '2 Exercises',
    kind: 'exercises',
    readyExerciseIds: ['cgbse-g10-math-c16-ex1', 'cgbse-g10-math-c16-ex2'],
  },
  {
    board: 'cgbse',
    gradeId: 'cgbse-g10',
    subjectId: 'cgbse-g10-hin',
    chapterId: 'cgbse-g10-hin-c1',
    readyLabel: '4 Sections',
    kind: 'textbook-qa',
  },
];

const CGBSE_SYLLABUS_GRADE_IDS: ReadonlySet<string> = new Set([
  'cgbse-g1',
  'cgbse-g2',
  'cgbse-g3',
  'cgbse-g4',
  'cgbse-g5',
  'cgbse-g6',
  'cgbse-g7',
  'cgbse-g8',
  'cgbse-g9',
  'cgbse-g10',
  'cgbse-g11',
  'cgbse-g12',
]);

function matchesBoardPrefix(id: string, board: BoardType): boolean {
  return typeof id === 'string' && id.startsWith(`${board}-`);
}

/**
 * Returns readiness for a single chapter under the active board.
 * Strictly isolated: CBSE never inherits CGBSE live chapter records.
 */
export function getChapterReadiness(
  chapterId: string,
  board: BoardType
): ChapterReadiness {
  if (!matchesBoardPrefix(chapterId, board)) {
    return {
      status: 'coming-soon',
      isReady: false,
      label: 'Coming Soon',
      kind: null,
    };
  }

  const record = LIVE_CHAPTER_REGISTRY.find(
    (entry) => entry.board === board && entry.chapterId === chapterId
  );

  if (record) {
    return {
      status: 'ready',
      isReady: true,
      label: record.readyLabel,
      kind: record.kind,
    };
  }

  return {
    status: 'coming-soon',
    isReady: false,
    label: 'Coming Soon',
    kind: null,
  };
}

/**
 * Returns readiness for a subject under the active board by rolling up
 * live chapters from LIVE_CHAPTER_REGISTRY.
 */
export function getSubjectReadiness(
  subjectId: string,
  board: BoardType,
  totalChapters: number = 0
): SubjectReadiness {
  if (!matchesBoardPrefix(subjectId, board)) {
    return {
      status: 'coming-soon',
      isReady: false,
      readyChapterCount: 0,
      label: 'Coming Soon',
    };
  }

  const readyChapterCount = LIVE_CHAPTER_REGISTRY.filter(
    (entry) => entry.board === board && entry.subjectId === subjectId
  ).length;

  if (readyChapterCount > 0) {
    return {
      status: 'ready',
      isReady: true,
      readyChapterCount,
      label: `${readyChapterCount} Ready`,
    };
  }

  if (board === 'cgbse' && totalChapters > 0) {
    return {
      status: 'syllabus-only',
      isReady: false,
      readyChapterCount: 0,
      label: 'Syllabus Only',
    };
  }

  return {
    status: 'coming-soon',
    isReady: false,
    readyChapterCount: 0,
    label: 'Coming Soon',
  };
}

/**
 * Returns readiness for a class/grade under the active board.
 * Under CGBSE: Class 10 -> "Content Ready", Classes 1-9 & 11-12 -> "Syllabus Listed".
 * Under CBSE: strictly "Coming Soon".
 */
export function getGradeReadiness(
  gradeId: string,
  board: BoardType
): GradeReadiness {
  if (!matchesBoardPrefix(gradeId, board)) {
    return {
      status: 'coming-soon',
      hasLiveContent: false,
      readyChapterCount: 0,
      readySubjectCount: 0,
      label: 'Coming Soon',
    };
  }

  const liveEntries = LIVE_CHAPTER_REGISTRY.filter(
    (entry) => entry.board === board && entry.gradeId === gradeId
  );

  if (liveEntries.length > 0) {
    const uniqueSubjects = new Set(liveEntries.map((entry) => entry.subjectId));
    return {
      status: 'ready',
      hasLiveContent: true,
      readyChapterCount: liveEntries.length,
      readySubjectCount: uniqueSubjects.size,
      label: 'Content Ready',
    };
  }

  if (board === 'cgbse' && CGBSE_SYLLABUS_GRADE_IDS.has(gradeId)) {
    return {
      status: 'syllabus-listed',
      hasLiveContent: false,
      readyChapterCount: 0,
      readySubjectCount: 0,
      label: 'Syllabus Listed',
    };
  }

  return {
    status: 'coming-soon',
    hasLiveContent: false,
    readyChapterCount: 0,
    readySubjectCount: 0,
    label: 'Coming Soon',
  };
}

/**
 * Convenience boolean check for whether a subject has live authored chapters
 * under the active board.
 */
export function isSubjectContentReady(subjectId: string, board: BoardType): boolean {
  return getSubjectReadiness(subjectId, board).isReady;
}

/**
 * Returns true only when an individual exercise/section ID is explicitly marked
 * ready under the active board in LIVE_CHAPTER_REGISTRY.
 */
export function isExerciseContentReady(exerciseId: string, board: BoardType): boolean {
  if (!matchesBoardPrefix(exerciseId, board)) {
    return false;
  }

  return LIVE_CHAPTER_REGISTRY.some(
    (entry) =>
      entry.board === board &&
      Array.isArray(entry.readyExerciseIds) &&
      entry.readyExerciseIds.includes(exerciseId)
  );
}

const STUDENT_GRADE_DESCRIPTIONS: Record<number, string> = {
  1: 'Reading, counting, and everyday discovery.',
  2: 'Building confidence in numbers, language, and nature.',
  3: 'Core arithmetic, reading fluency, and environmental studies.',
  4: 'Fractions, grammar, and exploring science concepts.',
  5: 'Strong foundations across Maths, English, Hindi, and EVS.',
  6: 'Step into middle school Maths, Science, and Social Studies.',
  7: 'Deeper problem-solving in Algebra, Science, and History.',
  8: 'Preparing core concepts for high school subjects.',
  9: 'High school fundamentals in Maths, Science, and Humanities.',
  10: 'Board exam syllabus, worked examples, and exercises.',
  11: 'Choose Science, Commerce, or Humanities for senior study.',
  12: 'Final board year curriculum across chosen streams.',
};

/**
 * Returns crisp, student-friendly grade copy without mutating stored Grade IDs or data.
 */
export function getStudentGradeDescription(level: number, fallback: string): string {
  return STUDENT_GRADE_DESCRIPTIONS[level] ?? fallback;
}

const MINOR_TITLE_WORDS = new Set([
  'a',
  'an',
  'and',
  'as',
  'at',
  'but',
  'by',
  'for',
  'from',
  'in',
  'into',
  'nor',
  'of',
  'on',
  'or',
  'over',
  'per',
  'the',
  'to',
  'up',
  'via',
  'with',
]);

const SPECIAL_WORD_CASING: Record<string, string> = {
  'co-ordinate': 'Co-ordinate',
  'co-ordinates': 'Co-ordinates',
};

function formatSingleWord(token: string, forceCapitalize: boolean): string {
  // Separate leading and trailing punctuation so core word casing works cleanly
  const match = token.match(/^([^A-Za-z]*)([A-Za-z][A-Za-z'’-]*)([^A-Za-z]*)$/);
  if (!match) return token;

  const [, leading, core, trailing] = match;
  const lowerCore = core.toLowerCase();

  // Preserve intentional all-caps acronyms/Roman numerals (e.g., DNA, EVS, II, III, IV)
  if (core.length >= 2 && core === core.toUpperCase() && /^[A-Z]+$/.test(core)) {
    return `${leading}${core}${trailing}`;
  }

  if (SPECIAL_WORD_CASING[lowerCore]) {
    return `${leading}${SPECIAL_WORD_CASING[lowerCore]}${trailing}`;
  }

  if (!forceCapitalize && MINOR_TITLE_WORDS.has(lowerCore)) {
    return `${leading}${lowerCore}${trailing}`;
  }

  // Handle hyphenated words (e.g., Non-Metals, Never-Never) without altering apostrophe suffixes
  if (core.includes('-')) {
    const formattedParts = core.split('-').map((part, idx) => {
      const lowerPart = part.toLowerCase();
      if (!part) return part;
      if (idx > 0 && MINOR_TITLE_WORDS.has(lowerPart)) {
        return lowerPart;
      }
      return lowerPart.charAt(0).toUpperCase() + lowerPart.slice(1);
    });
    return `${leading}${formattedParts.join('-')}${trailing}`;
  }

  const formattedCore = lowerCore.charAt(0).toUpperCase() + lowerCore.slice(1);
  return `${leading}${formattedCore}${trailing}`;
}

/**
 * Normalizes inconsistent English chapter titles into clean Title Case for display ONLY.
 * Never mutates underlying chapter IDs, subject IDs, or non-Latin (Hindi/Sanskrit) titles.
 */
export function formatChapterDisplayTitle(rawTitle: string): string {
  const trimmed = rawTitle.trim();
  if (!trimmed || !/[A-Za-z]/.test(trimmed)) {
    return trimmed;
  }

  const tokens = trimmed.split(/\s+/);
  const formatted = tokens.map((token, index) => {
    const prevToken = index > 0 ? tokens[index - 1] : '';
    const isFirstOrLast = index === 0 || index === tokens.length - 1;
    const afterSeparator =
      prevToken.endsWith(':') ||
      prevToken === '—' ||
      prevToken === '-' ||
      prevToken.endsWith('?') ||
      prevToken.endsWith('!');

    return formatSingleWord(token, isFirstOrLast || afterSeparator);
  });

  return formatted.join(' ');
}
