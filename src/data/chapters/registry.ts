import { BoardType } from '../../context/UserPreferencesContext';
import { ChapterModule, ChapterStudyMode } from './types';

interface ChapterLoaderEntry {
  board: BoardType;
  mode: ChapterStudyMode;
  load: () => Promise<{ default: ChapterModule }>;
}

/**
 * Lazy-loadable chapter registry using dynamic import() code splitting.
 * Add upcoming Class 10 chapters here as standalone modules so the initial JS bundle
 * stays small and no custom per-chapter UI rewrites are required.
 */
const CHAPTER_MODULE_LOADERS: Record<string, ChapterLoaderEntry> = {
  'cgbse-g10-math-c1': {
    board: 'cgbse',
    mode: 'exercises',
    load: () => import('./cgbse-g10-math-c1'),
  },
  'cgbse-g10-math-c2': {
    board: 'cgbse',
    mode: 'exercises',
    load: () => import('./cgbse-g10-math-c2'),
  },
  'cgbse-g10-math-c3': {
    board: 'cgbse',
    mode: 'exercises',
    load: () => import('./cgbse-g10-math-c3'),
  },
  'cgbse-g10-math-c4': {
    board: 'cgbse',
    mode: 'exercises',
    load: () => import('./cgbse-g10-math-c4'),
  },
  'cgbse-g10-math-c5': {
    board: 'cgbse',
    mode: 'exercises',
    load: () => import('./cgbse-g10-math-c5'),
  },
  'cgbse-g10-math-c6': {
    board: 'cgbse',
    mode: 'exercises',
    load: () => import('./cgbse-g10-math-c6'),
  },
  'cgbse-g10-math-c7': {
    board: 'cgbse',
    mode: 'exercises',
    load: () => import('./cgbse-g10-math-c7'),
  },
  'cgbse-g10-math-c8': {
    board: 'cgbse',
    mode: 'exercises',
    load: () => import('./cgbse-g10-math-c8'),
  },
  'cgbse-g10-math-c9': {
    board: 'cgbse',
    mode: 'exercises',
    load: () => import('./cgbse-g10-math-c9'),
  },
  'cgbse-g10-math-c10': {
    board: 'cgbse',
    mode: 'exercises',
    load: () => import('./cgbse-g10-math-c10'),
  },
  'cgbse-g10-math-c11': {
    board: 'cgbse',
    mode: 'exercises',
    load: () => import('./cgbse-g10-math-c11'),
  },
  'cgbse-g10-math-c12': {
    board: 'cgbse',
    mode: 'exercises',
    load: () => import('./cgbse-g10-math-c12'),
  },
  'cgbse-g10-math-c13': {
    board: 'cgbse',
    mode: 'exercises',
    load: () => import('./cgbse-g10-math-c13'),
  },
  'cgbse-g10-math-c14': {
    board: 'cgbse',
    mode: 'exercises',
    load: () => import('./cgbse-g10-math-c14'),
  },
  'cgbse-g10-math-c15': {
    board: 'cgbse',
    mode: 'exercises',
    load: () => import('./cgbse-g10-math-c15'),
  },
  'cgbse-g10-math-c16': {
    board: 'cgbse',
    mode: 'exercises',
    load: () => import('./cgbse-g10-math-c16'),
  },
  'cgbse-g10-hin-c1': {
    board: 'cgbse',
    mode: 'textbook-qa',
    load: () => import('./cgbse-g10-hin-c1'),
  },
};

const moduleCache = new Map<string, ChapterModule>();

function isBoardAuthorized(chapterId: string, board: BoardType): boolean {
  if (!chapterId || !chapterId.startsWith(`${board}-`)) {
    return false;
  }
  const entry = CHAPTER_MODULE_LOADERS[chapterId];
  return Boolean(entry && entry.board === board);
}

/**
 * Synchronously checks whether a lazy-loadable chapter module is registered for the active board.
 */
export function hasChapterModule(chapterId: string, board: BoardType): boolean {
  return isBoardAuthorized(chapterId, board);
}

/**
 * Synchronously returns the declared study mode for a registered chapter under the active board.
 */
export function getChapterStudyMode(
  chapterId: string,
  board: BoardType
): ChapterStudyMode | null {
  if (!isBoardAuthorized(chapterId, board)) {
    return null;
  }
  return CHAPTER_MODULE_LOADERS[chapterId].mode;
}

/**
 * Lists all registered chapter IDs for a given board.
 */
export function getRegisteredChapterIds(board: BoardType): string[] {
  return Object.entries(CHAPTER_MODULE_LOADERS)
    .filter(([, entry]) => entry.board === board)
    .map(([id]) => id);
}

/**
 * Dynamically loads and caches a chapter content module on demand.
 * Strictly isolated by board: CBSE never loads CGBSE modules.
 */
export async function loadChapterModule(
  chapterId: string,
  board: BoardType
): Promise<ChapterModule | null> {
  if (!isBoardAuthorized(chapterId, board)) {
    return null;
  }

  const cacheKey = `${board}:${chapterId}`;
  const cached = moduleCache.get(cacheKey);
  if (cached) {
    return cached;
  }

  const entry = CHAPTER_MODULE_LOADERS[chapterId];
  const imported = await entry.load();
  const chapterModule = imported.default;

  if (!chapterModule || chapterModule.board !== board || chapterModule.chapterId !== chapterId) {
    return null;
  }

  moduleCache.set(cacheKey, chapterModule);
  return chapterModule;
}

/**
 * Clears the in-memory chapter module cache (primarily for unit tests).
 */
export function clearChapterModuleCache(): void {
  moduleCache.clear();
}
