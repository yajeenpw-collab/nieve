import React from 'react';
import { useClassesState } from './ClassesStateContext';
import { ChevronRight, LayoutGrid } from 'lucide-react';

export const ClassesBreadcrumbs: React.FC = () => {
  const {
    selectedGrade,
    setSelectedGrade,
    selectedStream,
    setSelectedStream,
    selectedSubject,
    setSelectedSubject,
    selectedChapter,
    setSelectedChapter,
    selectedTopic,
    setSelectedTopic,
    resetToGrade,
  } = useClassesState();

  if (!selectedGrade) return null;

  const streamName = selectedStream ? selectedStream.charAt(0).toUpperCase() + selectedStream.slice(1) : '';

  return (
    <nav className="flex items-center space-x-1.5 text-xs text-slate-600 mb-6 overflow-x-auto no-scrollbar pb-2">
      <button
        onClick={() => setSelectedGrade(null)}
        className="flex items-center gap-1 hover:text-blue-600 transition-colors p-1 rounded hover:bg-slate-100"
        title="All Classes"
      >
        <LayoutGrid className="w-3.5 h-3.5 text-slate-600" />
      </button>

      <ChevronRight className="w-3 h-3 text-slate-400 shrink-0" />
      
      {!selectedSubject && !selectedStream ? (
        <span className="font-semibold text-slate-900 whitespace-nowrap">{selectedGrade.name}</span>
      ) : (
        <button
          onClick={resetToGrade}
          className="hover:text-blue-600 transition-colors font-medium hover:underline underline-offset-2 whitespace-nowrap"
        >
          {selectedGrade.name}
        </button>
      )}

      {selectedStream && (
        <>
          <ChevronRight className="w-3 h-3 text-slate-400 shrink-0" />
          {!selectedSubject ? (
            <span className="font-semibold text-slate-900 whitespace-nowrap">{streamName}</span>
          ) : (
            <button
              onClick={() => {
                setSelectedSubject(null);
                setSelectedChapter(null);
                setSelectedTopic(null);
              }}
              className="hover:text-blue-600 transition-colors font-medium hover:underline underline-offset-2 whitespace-nowrap"
            >
              {streamName}
            </button>
          )}
        </>
      )}

      {selectedSubject && (
        <>
          <ChevronRight className="w-3 h-3 text-slate-400 shrink-0" />
          {!selectedChapter ? (
            <span className="font-semibold text-slate-900 whitespace-nowrap">{selectedSubject.name}</span>
          ) : (
            <button
              onClick={() => {
                setSelectedChapter(null);
                setSelectedTopic(null);
              }}
              className="hover:text-blue-600 transition-colors font-medium hover:underline underline-offset-2 whitespace-nowrap line-clamp-1 max-w-[150px]"
              title={selectedSubject.name}
            >
              {selectedSubject.name}
            </button>
          )}
        </>
      )}

      {selectedChapter && (
        <>
          <ChevronRight className="w-3 h-3 text-slate-400 shrink-0" />
          {!selectedTopic ? (
            <span className="font-semibold text-slate-900 whitespace-nowrap line-clamp-1 max-w-[200px]" title={selectedChapter.name}>
              {selectedChapter.name}
            </span>
          ) : (
            <button
              onClick={() => setSelectedTopic(null)}
              className="hover:text-blue-600 transition-colors font-medium hover:underline underline-offset-2 whitespace-nowrap line-clamp-1 max-w-[150px]"
              title={selectedChapter.name}
            >
              {selectedChapter.name}
            </button>
          )}
        </>
      )}

      {selectedTopic && (
        <>
          <ChevronRight className="w-3 h-3 text-slate-400 shrink-0" />
          <span className="font-semibold text-slate-900 whitespace-nowrap line-clamp-1 max-w-[200px]" title={selectedTopic.name}>
            {selectedTopic.name}
          </span>
        </>
      )}
    </nav>
  );
};
