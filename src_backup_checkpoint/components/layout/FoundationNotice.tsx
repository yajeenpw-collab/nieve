import React, { useState } from 'react';
import { Sparkles, Info, X, ChevronRight } from 'lucide-react';
import { useNavigation } from '../../context/NavigationContext';
import { Badge } from '../ui/Badge';

export const FoundationNotice: React.FC = () => {
  const [dismissed, setDismissed] = useState(false);
  const { activeSection, setActiveSection, currentSectionMeta } = useNavigation();

  if (dismissed) return null;

  return (
    <div className="mb-6 rounded-xl border border-blue-100 bg-gradient-to-r from-blue-50/90 via-sky-50/50 to-indigo-50/40 p-4 shadow-2xs">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-start sm:items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-blue-600 text-white flex items-center justify-center shrink-0 shadow-2xs">
            <Sparkles className="w-4 h-4" />
          </div>
          <div className="flex flex-col">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-xs font-bold text-slate-900">
                NIEVE Learnings Core Foundation
              </span>
              <Badge variant="brand" size="sm">
                Clean Architecture Active
              </Badge>
            </div>
            <p className="text-xs text-slate-600 mt-0.5">
              Current Active Section: <span className="font-semibold text-blue-700">{currentSectionMeta.label}</span>. Ready for modular feature expansion without structural changes.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0 self-end sm:self-center">
          {activeSection !== 'nieve-ai' && (
            <button
              onClick={() => setActiveSection('nieve-ai')}
              className="text-xs font-semibold text-blue-700 hover:text-blue-800 flex items-center gap-1 hover:underline underline-offset-2"
            >
              <span>Explore NIEVE AI</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          )}
          <button
            onClick={() => setDismissed(true)}
            className="p-1 rounded-md text-slate-600 hover:text-slate-700 hover:bg-blue-100/60 transition-colors"
            title="Dismiss notice"
            aria-label="Dismiss banner"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
