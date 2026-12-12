import { Chapter, Grade, Stream, Subject, Topic } from '../types/academic';
import { SectionId } from '../types';
import { BoardType } from '../context/UserPreferencesContext';
import { isValidGrade } from './academicValidation';

export interface AppHistoryState {
  __nieveHistory: true;
  section: SectionId;
  board: BoardType;
  grade: Grade | null;
  stream: Stream | null;
  subject: Subject | null;
  chapter: Chapter | null;
  topic: Topic | null;
}

const VALID_SECTIONS = new Set<SectionId>([
  'home',
  'study',
  'classes',
  'mathematics',
  'textbook-learning',
  'nieve-ai',
  'practice',
  'tests',
  'question-bank',
  'profile',
]);

const VALID_STREAMS = new Set<Stream>(['science', 'commerce', 'humanities']);
const VALID_TOPIC_TYPES = new Set<Topic['type']>(['reading', 'video', 'interactive']);

export function isValidSectionId(value: unknown): value is SectionId {
  return typeof value === 'string' && VALID_SECTIONS.has(value as SectionId);
}

export function isValidBoard(value: unknown): value is BoardType {
  return value === 'cgbse' || value === 'cbse';
}

function isValidStream(value: unknown): value is Stream {
  return typeof value === 'string' && VALID_STREAMS.has(value as Stream);
}

function isValidSubjectForGrade(value: unknown, board: BoardType, gradeId: string): value is Subject {
  if (!value || typeof value !== 'object') return false;
  const candidate = value as Record<string, unknown>;
  return (
    typeof candidate.id === 'string' &&
    candidate.id.startsWith(`${board}-`) &&
    candidate.gradeId === gradeId &&
    typeof candidate.name === 'string' &&
    typeof candidate.description === 'string' &&
    typeof candidate.iconName === 'string' &&
    typeof candidate.colorTheme === 'string' &&
    typeof candidate.totalChapters === 'number'
  );
}

function isValidChapterForSubject(value: unknown, board: BoardType, subjectId: string): value is Chapter {
  if (!value || typeof value !== 'object') return false;
  const candidate = value as Record<string, unknown>;
  return (
    typeof candidate.id === 'string' &&
    candidate.id.startsWith(`${board}-`) &&
    candidate.subjectId === subjectId &&
    typeof candidate.name === 'string' &&
    typeof candidate.description === 'string' &&
    typeof candidate.order === 'number' &&
    typeof candidate.totalTopics === 'number'
  );
}

function isValidTopicForChapter(value: unknown, board: BoardType, chapterId: string): value is Topic {
  if (!value || typeof value !== 'object') return false;
  const candidate = value as Record<string, unknown>;
  return (
    typeof candidate.id === 'string' &&
    candidate.id.startsWith(`${board}-`) &&
    candidate.chapterId === chapterId &&
    typeof candidate.name === 'string' &&
    typeof candidate.description === 'string' &&
    typeof candidate.order === 'number' &&
    typeof candidate.durationMinutes === 'number' &&
    typeof candidate.type === 'string' &&
    VALID_TOPIC_TYPES.has(candidate.type as Topic['type'])
  );
}

/**
 * Ensures all non-null curriculum entities in a snapshot belong to the snapshot's board.
 * Used to skip transient intermediate renders during a board switch.
 */
export function isHistoryStateBoardConsistent(
  state: Omit<AppHistoryState, '__nieveHistory'>
): boolean {
  const prefix = `${state.board}-`;
  if (state.grade && !state.grade.id.startsWith(prefix)) return false;
  if (state.subject && !state.subject.id.startsWith(prefix)) return false;
  if (state.chapter && !state.chapter.id.startsWith(prefix)) return false;
  if (state.topic && !state.topic.id.startsWith(prefix)) return false;
  return true;
}

/**
 * Creates a clean, board-validated snapshot suitable for window.history.pushState / replaceState.
 */
export function createHistoryState(
  input: Omit<AppHistoryState, '__nieveHistory'>
): AppHistoryState {
  const board: BoardType = isValidBoard(input.board) ? input.board : 'cgbse';
  const section: SectionId = isValidSectionId(input.section) ? input.section : 'home';

  if (section !== 'classes') {
    return {
      __nieveHistory: true,
      section,
      board,
      grade: null,
      stream: null,
      subject: null,
      chapter: null,
      topic: null,
    };
  }

  const grade =
    input.grade && isValidGrade(input.grade) && input.grade.id.startsWith(`${board}-`)
      ? input.grade
      : null;

  const stream =
    grade && grade.group === 'higher-secondary' && isValidStream(input.stream)
      ? input.stream
      : null;

  const subject =
    grade && isValidSubjectForGrade(input.subject, board, grade.id)
      ? input.subject
      : null;

  const chapter =
    subject && isValidChapterForSubject(input.chapter, board, subject.id)
      ? input.chapter
      : null;

  const topic =
    chapter && isValidTopicForChapter(input.topic, board, chapter.id)
      ? input.topic
      : null;

  return {
    __nieveHistory: true,
    section,
    board,
    grade,
    stream,
    subject,
    chapter,
    topic,
  };
}

/**
 * Validates and sanitizes an unknown window.history.state payload from popstate.
 * Returns null if the payload is not a valid NIEVE history entry.
 */
export function sanitizeHistoryState(raw: unknown): AppHistoryState | null {
  if (!raw || typeof raw !== 'object') return null;
  const candidate = raw as Record<string, unknown>;
  if (candidate.__nieveHistory !== true) return null;
  if (!isValidSectionId(candidate.section) || !isValidBoard(candidate.board)) return null;

  return createHistoryState({
    section: candidate.section,
    board: candidate.board,
    grade: (candidate.grade as Grade | null) ?? null,
    stream: (candidate.stream as Stream | null) ?? null,
    subject: (candidate.subject as Subject | null) ?? null,
    chapter: (candidate.chapter as Chapter | null) ?? null,
    topic: (candidate.topic as Topic | null) ?? null,
  });
}

/**
 * Builds a clean, readable hash URL matching the current navigation snapshot.
 */
export function buildHistoryHash(state: AppHistoryState): string {
  if (state.section !== 'classes') {
    return `#/${state.section}`;
  }

  const segments: string[] = ['classes', state.board];
  if (state.grade) {
    segments.push(encodeURIComponent(state.grade.id));
    if (state.stream) {
      segments.push(encodeURIComponent(state.stream));
    }
    if (state.subject) {
      segments.push(encodeURIComponent(state.subject.id));
      if (state.chapter) {
        segments.push(encodeURIComponent(state.chapter.id));
        if (state.topic) {
          segments.push(encodeURIComponent(state.topic.id));
        }
      }
    }
  }
  return `#/${segments.join('/')}`;
}

/**
 * Canonical deduplication key for comparing two history snapshots.
 */
export function getHistoryStateKey(state: AppHistoryState): string {
  return [
    state.section,
    state.board,
    state.grade?.id ?? '',
    state.stream ?? '',
    state.subject?.id ?? '',
    state.chapter?.id ?? '',
    state.topic?.id ?? '',
  ].join('|');
}

/**
 * Parses an initial top-level section (and optional board) from window.location.hash.
 */
export function parseInitialHash(hash: string): { section?: SectionId; board?: BoardType } {
  if (!hash || !hash.startsWith('#/')) return {};
  const parts = hash.slice(2).split('/').filter(Boolean);
  const result: { section?: SectionId; board?: BoardType } = {};
  if (parts[0] && isValidSectionId(parts[0])) {
    result.section = parts[0];
  }
  if (parts[0] === 'classes' && parts[1] && isValidBoard(parts[1])) {
    result.board = parts[1];
  }
  return result;
}
