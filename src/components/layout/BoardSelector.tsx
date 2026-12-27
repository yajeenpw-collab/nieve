import React from 'react';
import { GraduationCap } from 'lucide-react';
import { useUserPreferences } from '../../context/UserPreferencesContext';
import { useNavigation } from '../../context/NavigationContext';
import { useClassesState } from '../../views/classes/ClassesStateContext';

export const BoardSelector: React.FC = () => {
  const { board, setBoard, myClass } = useUserPreferences();
  const { setActiveSection } = useNavigation();
  const { setSelectedGrade, resetToGrade } = useClassesState();

  return (
    <div className="w-full max-w-full min-w-0 box-border bg-white border-b border-slate-200 shrink-0">
      <div className="w-full max-w-7xl min-w-0 box-border mx-auto px-3 sm:px-6 lg:px-8 h-11 sm:h-12 flex items-center justify-between gap-2">
        <div
          role="group"
          aria-label="Education board selector"
          className="flex items-center space-x-1 bg-slate-100/80 p-1 rounded-lg border border-slate-200/60 shrink-0"
        >
          <button
            onClick={() => setBoard('cgbse')}
            className={`px-2.5 sm:px-4 py-1 sm:py-1.5 text-xs font-semibold rounded-md transition-all duration-200 whitespace-nowrap ${
              board === 'cgbse'
                ? 'bg-white text-blue-600 shadow-sm border border-slate-200/50'
                : 'text-slate-600 hover:text-slate-800 hover:bg-slate-200/50'
            }`}
          >
            CGBSE
          </button>
          <button
            onClick={() => setBoard('cbse')}
            className={`px-2.5 sm:px-4 py-1 sm:py-1.5 text-xs font-semibold rounded-md transition-all duration-200 whitespace-nowrap ${
              board === 'cbse'
                ? 'bg-white text-blue-600 shadow-sm border border-slate-200/50'
                : 'text-slate-600 hover:text-slate-800 hover:bg-slate-200/50'
            }`}
          >
            CBSE
          </button>
        </div>

        {/* Mobile My Class quick-access pill (keeps TopBar uncluttered down to 360px) */}
        {myClass && (
          <div className="sm:hidden flex min-w-0 justify-end">
            <button
              type="button"
              onClick={() => {
                resetToGrade();
                setSelectedGrade(myClass);
                setActiveSection('classes');
              }}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap min-w-0 max-w-[148px] overflow-hidden bg-blue-50/80 hover:bg-blue-100 text-blue-700 border border-blue-100/60 transition-all duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 active:scale-[0.98]"
            >
              <GraduationCap className="w-3.5 h-3.5 shrink-0" />
              <span className="truncate">{myClass.name}</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
