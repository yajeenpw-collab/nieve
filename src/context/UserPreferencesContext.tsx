import React, { createContext, useCallback, useContext, useState } from 'react';
import { Grade } from '../types/academic';
import { isValidGrade } from '../utils/academicValidation';

export type BoardType = 'cgbse' | 'cbse';

interface UserPreferencesContextType {
  myClass: Grade | null;
  setMyClass: (grade: Grade | null) => void;
  board: BoardType;
  setBoard: (board: BoardType) => void;
}

const BOARD_STORAGE_KEY = 'nieve_user_board';
const LEGACY_MY_CLASS_KEY = 'nieve_user_my_class';

const getMyClassStorageKey = (board: BoardType): string => `nieve_user_my_class_${board}`;

function readPersistedMyClass(board: BoardType): Grade | null {
  try {
    const scopedRaw = localStorage.getItem(getMyClassStorageKey(board));
    if (scopedRaw) {
      const parsed: unknown = JSON.parse(scopedRaw);
      if (isValidGrade(parsed) && parsed.id.startsWith(`${board}-`)) {
        return parsed;
      }
      return null;
    }

    // One-time safe fallback to legacy key only if it belongs to the active board
    const legacyRaw = localStorage.getItem(LEGACY_MY_CLASS_KEY);
    if (legacyRaw) {
      const parsed: unknown = JSON.parse(legacyRaw);
      if (isValidGrade(parsed) && parsed.id.startsWith(`${board}-`)) {
        return parsed;
      }
    }
    return null;
  } catch {
    return null;
  }
}

const UserPreferencesContext = createContext<UserPreferencesContextType | undefined>(undefined);

export const UserPreferencesProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [board, setBoardState] = useState<BoardType>(() => {
    try {
      const stored = localStorage.getItem(BOARD_STORAGE_KEY);
      return stored === 'cbse' || stored === 'cgbse' ? stored : 'cgbse';
    } catch {
      return 'cgbse';
    }
  });

  const [myClass, setMyClassState] = useState<Grade | null>(() => readPersistedMyClass(board));

  const setMyClass = useCallback((grade: Grade | null) => {
    const validGrade = grade && isValidGrade(grade) && grade.id.startsWith(`${board}-`) ? grade : null;
    setMyClassState(validGrade);
    try {
      const storageKey = getMyClassStorageKey(board);
      if (validGrade) {
        localStorage.setItem(storageKey, JSON.stringify(validGrade));
      } else {
        localStorage.removeItem(storageKey);
      }
    } catch {
      // Ignore storage quota or private-mode errors
    }
  }, [board]);

  const setBoard = useCallback((newBoard: BoardType) => {
    setBoardState(newBoard);
    setMyClassState(readPersistedMyClass(newBoard));
    try {
      localStorage.setItem(BOARD_STORAGE_KEY, newBoard);
    } catch {
      // Ignore storage quota or private-mode errors
    }
  }, []);

  return (
    <UserPreferencesContext.Provider value={{ myClass, setMyClass, board, setBoard }}>
      {children}
    </UserPreferencesContext.Provider>
  );
};

export const useUserPreferences = () => {
  const context = useContext(UserPreferencesContext);
  if (!context) {
    throw new Error('useUserPreferences must be used within a UserPreferencesProvider');
  }
  return context;
};
