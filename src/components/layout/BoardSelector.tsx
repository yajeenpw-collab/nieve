import React from 'react';
import { GraduationCap } from 'lucide-react';
import { useUserPreferences } from '../../context/UserPreferencesContext';
import { useNavigation } from '../../context/NavigationContext';
import { useClassesState } from '../../views/classes/ClassesStateContext';
import { Button } from '../ui/Button';

export const BoardSelector: React.FC = () => {
  const { board, setBoard, myClass } = useUserPreferences();
  const { setActiveSection } = useNavigation();
  const { setSelectedGrade, resetToGrade } = useClassesState();

  return (
    <div className="w-full bg-white border-b border-slate-200 shrink-0">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-11 sm:h-12 flex items-center justify-between gap-2">
        <div
          role="group"
          aria-label="Education board selector"
          className="flex items-center space-x-1 bg-slate-100/80 p-1 rounded-lg border border-slate-200/60 shrink-0"
        >
          <button
            onClick={() => setBoard('cgbse')}
            className={`px-3 sm:px-4 py-1 sm:py-1.5 text-xs font-semibold rounded-md transition-all duration-200 whitespace-nowrap ${
              board === 'cgbse'
                ? 'bg-white text-blue-600 shadow-sm border border-slate-200/50'
                : 'text-slate-600 hover:text-slate-800 hover:bg-slate-200/50'
            }`}
          >
            CGBSE
          </button>
          <button
            onClick={() => setBoard('cbse')}
            className={`px-3 sm:px-4 py-1 sm:py-1.5 text-xs font-semibold rounded-md transition-all duration-200 whitespace-nowrap ${
              board === 'cbse'
                ? 'bg-white text-blue-600 shadow-sm border border-slate-200/50'
                : 'text-slate-600 hover:text-slate-800 hover:bg-slate-200/50'
            }`}
          >
            CBSE
          </button>
        </div>

        {/* Mobile My Class quick-access pill (keeps TopBar uncluttered down to 375px) */}
        {myClass && (
          <div className="sm:hidden flex shrink-0">
            <Button
              variant="subtle"
              size="sm"
              leftIcon={<GraduationCap className="w-3.5 h-3.5 shrink-0" />}
              onClick={() => {
                resetToGrade();
                setSelectedGrade(myClass);
                setActiveSection('classes');
              }}
              className="whitespace-nowrap shrink-0 max-w-[160px]"
            >
              <span className="truncate">{myClass.name}</span>
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};
