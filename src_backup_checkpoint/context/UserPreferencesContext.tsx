import React, { createContext, useContext, useState, useEffect } from 'react';
import { Grade } from '../types/academic';

export type BoardType = 'cgbse' | 'cbse';

interface UserPreferencesContextType {
  myClass: Grade | null;
  setMyClass: (grade: Grade | null) => void;
  board: BoardType;
  setBoard: (board: BoardType) => void;
}

const UserPreferencesContext = createContext<UserPreferencesContextType | undefined>(undefined);

export const UserPreferencesProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [board, setBoardState] = useState<BoardType>(() => {
    try {
      const stored = localStorage.getItem('nieve_user_board') as BoardType;
      return stored === 'cbse' || stored === 'cgbse' ? stored : 'cgbse';
    } catch {
      return 'cgbse';
    }
  });

  const [myClass, setMyClassState] = useState<Grade | null>(() => {
    try {
      const stored = localStorage.getItem('nieve_user_my_class');
      if (stored) {
        const parsed = JSON.parse(stored);
        if (parsed && parsed.id) {
          parsed.id = parsed.id.replace(/^cgbse-|^cbse-/, `${board}-`);
        }
        return parsed;
      }
      return null;
    } catch {
      return null;
    }
  });

  const setMyClass = (grade: Grade | null) => {
    setMyClassState(grade);
    try {
      if (grade) {
        localStorage.setItem('nieve_user_my_class', JSON.stringify(grade));
      } else {
        localStorage.removeItem('nieve_user_my_class');
      }
    } catch {
      // Ignore
    }
  };

  const setBoard = (newBoard: BoardType) => {
    setBoardState(newBoard);
    try {
      localStorage.setItem('nieve_user_board', newBoard);
    } catch {
      // Ignore
    }
  };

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

