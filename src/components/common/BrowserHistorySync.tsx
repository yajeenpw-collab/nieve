import React, { useEffect, useRef } from 'react';
import { useNavigation } from '../../context/NavigationContext';
import { BoardType, useUserPreferences } from '../../context/UserPreferencesContext';
import { useClassesState } from '../../views/classes/ClassesStateContext';
import {
  buildHistoryHash,
  createHistoryState,
  getHistoryStateKey,
  isHistoryStateBoardConsistent,
  parseInitialHash,
  sanitizeHistoryState,
} from '../../utils/navigationHistory';

/**
 * Synchronizes browser Back/Forward history (pushState + popstate + clean hash URLs)
 * with NavigationContext, UserPreferencesContext (board), and ClassesStateContext.
 */
export const BrowserHistorySync: React.FC = () => {
  const { activeSection, setActiveSection } = useNavigation();
  const { board, setBoard } = useUserPreferences();
  const {
    selectedGrade,
    selectedStream,
    selectedSubject,
    selectedChapter,
    selectedTopic,
    restoreSnapshot,
  } = useClassesState();

  const initializedRef = useRef(false);
  const isApplyingPopstateRef = useRef(false);
  const pendingPopstateKeyRef = useRef<string | null>(null);
  const lastCommittedKeyRef = useRef<string>('');
  const currentBoardRef = useRef<BoardType>(board);
  currentBoardRef.current = board;

  // Initial mount: hydrate from history.state or URL hash, then normalize entry with replaceState
  useEffect(() => {
    if (initializedRef.current) return;
    initializedRef.current = true;

    const existing = sanitizeHistoryState(window.history.state);
    if (existing) {
      const existingKey = getHistoryStateKey(existing);
      lastCommittedKeyRef.current = existingKey;
      isApplyingPopstateRef.current = true;
      pendingPopstateKeyRef.current = existingKey;
      if (existing.board !== currentBoardRef.current) {
        setBoard(existing.board);
      }
      restoreSnapshot({
        board: existing.board,
        grade: existing.grade,
        stream: existing.stream,
        subject: existing.subject,
        chapter: existing.chapter,
        topic: existing.topic,
      });
      setActiveSection(existing.section);
      window.history.replaceState(existing, '', buildHistoryHash(existing));
      return;
    }

    const fromHash = parseInitialHash(window.location.hash);
    const initialBoard = fromHash.board ?? currentBoardRef.current;
    const initialSection = fromHash.section ?? activeSection;
    const initialSnapshot = createHistoryState({
      section: initialSection,
      board: initialBoard,
      grade: null,
      stream: null,
      subject: null,
      chapter: null,
      topic: null,
    });
    const initialKey = getHistoryStateKey(initialSnapshot);
    lastCommittedKeyRef.current = initialKey;

    if (initialBoard !== currentBoardRef.current || initialSection !== activeSection) {
      isApplyingPopstateRef.current = true;
      pendingPopstateKeyRef.current = initialKey;
      if (initialBoard !== currentBoardRef.current) {
        setBoard(initialBoard);
      }
      restoreSnapshot({
        board: initialBoard,
        grade: null,
        stream: null,
        subject: null,
        chapter: null,
        topic: null,
      });
      setActiveSection(initialSection);
    }

    window.history.replaceState(initialSnapshot, '', buildHistoryHash(initialSnapshot));
    // Intentionally run once on mount to establish the root history entry
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Push one atomic history entry per committed user navigation transition
  useEffect(() => {
    if (!initializedRef.current) return;

    const rawSnapshot = {
      section: activeSection,
      board,
      grade: selectedGrade,
      stream: selectedStream,
      subject: selectedSubject,
      chapter: selectedChapter,
      topic: selectedTopic,
    };

    // Skip transient render during board switch before ClassesStateContext clears old board entities
    if (!isHistoryStateBoardConsistent(rawSnapshot)) {
      return;
    }

    const snapshot = createHistoryState(rawSnapshot);
    const key = getHistoryStateKey(snapshot);

    if (isApplyingPopstateRef.current) {
      if (pendingPopstateKeyRef.current === null || key === pendingPopstateKeyRef.current) {
        isApplyingPopstateRef.current = false;
        pendingPopstateKeyRef.current = null;
        lastCommittedKeyRef.current = key;
      }
      return;
    }

    if (key === lastCommittedKeyRef.current) {
      return;
    }

    lastCommittedKeyRef.current = key;
    window.history.pushState(snapshot, '', buildHistoryHash(snapshot));
  }, [
    activeSection,
    board,
    selectedGrade,
    selectedStream,
    selectedSubject,
    selectedChapter,
    selectedTopic,
  ]);

  // Listen to browser/Android Back & Forward navigation
  useEffect(() => {
    const handlePopState = (event: PopStateEvent) => {
      const sanitized = sanitizeHistoryState(event.state);
      const target =
        sanitized ??
        (() => {
          const parsed = parseInitialHash(window.location.hash);
          return createHistoryState({
            section: parsed.section ?? 'home',
            board: parsed.board ?? currentBoardRef.current,
            grade: null,
            stream: null,
            subject: null,
            chapter: null,
            topic: null,
          });
        })();

      const targetKey = getHistoryStateKey(target);
      if (targetKey === lastCommittedKeyRef.current) {
        isApplyingPopstateRef.current = false;
        pendingPopstateKeyRef.current = null;
        return;
      }

      isApplyingPopstateRef.current = true;
      pendingPopstateKeyRef.current = targetKey;
      lastCommittedKeyRef.current = targetKey;

      if (target.board !== currentBoardRef.current) {
        setBoard(target.board);
      }

      restoreSnapshot({
        board: target.board,
        grade: target.grade,
        stream: target.stream,
        subject: target.subject,
        chapter: target.chapter,
        topic: target.topic,
      });

      setActiveSection(target.section);
    };

    window.addEventListener('popstate', handlePopState);
    return () => {
      window.removeEventListener('popstate', handlePopState);
    };
  }, [restoreSnapshot, setActiveSection, setBoard]);

  return null;
};
