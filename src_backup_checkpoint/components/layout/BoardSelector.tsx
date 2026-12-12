import React from 'react';
import { useUserPreferences, BoardType } from '../../context/UserPreferencesContext';

export const BoardSelector: React.FC = () => {
  const { board, setBoard } = useUserPreferences();

  return (
    <div className="w-full bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-12 flex items-center">
        <div className="flex items-center space-x-1 bg-slate-100/80 p-1 rounded-lg border border-slate-200/60">
          <button
            onClick={() => setBoard('cgbse')}
            className={`px-4 py-1.5 text-xs font-semibold rounded-md transition-all duration-200 ${
              board === 'cgbse'
                ? 'bg-white text-blue-600 shadow-sm border border-slate-200/50'
                : 'text-slate-500 hover:text-slate-700 hover:bg-slate-200/50'
            }`}
          >
            CGBSE
          </button>
          <button
            onClick={() => setBoard('cbse')}
            className={`px-4 py-1.5 text-xs font-semibold rounded-md transition-all duration-200 ${
              board === 'cbse'
                ? 'bg-white text-blue-600 shadow-sm border border-slate-200/50'
                : 'text-slate-500 hover:text-slate-700 hover:bg-slate-200/50'
            }`}
          >
            CBSE
          </button>
        </div>
      </div>
    </div>
  );
};
