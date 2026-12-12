import React from 'react';
import { ArrowLeft } from 'lucide-react';

export interface StudyHeaderStripProps {
  backLabel: string;
  onBack: () => void;
  title: string;
  subtitle?: string;
  statusSlot?: React.ReactNode;
}

/**
 * Shared compact study header strip used across Chapter Overviews,
 * Maths Exercises, and Multi-Section Reading/Q&A lessons so Question 1
 * starts immediately above the fold on desktop and 375px mobile.
 */
export const StudyHeaderStrip: React.FC<StudyHeaderStripProps> = ({
  backLabel,
  onBack,
  title,
  subtitle,
  statusSlot,
}) => {
  return (
    <div className="bg-white border border-slate-200/90 rounded-xl px-4 py-3 sm:px-5 sm:py-3.5 shadow-2xs">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 sm:gap-4">
        <div className="min-w-0 space-y-1">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-blue-600 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded"
          >
            <ArrowLeft className="w-3.5 h-3.5 shrink-0" />
            <span className="truncate">{backLabel}</span>
          </button>

          <div className="min-w-0">
            <h1 className="text-lg sm:text-xl font-bold text-slate-900 tracking-tight leading-snug text-balance">
              {title}
            </h1>
            {subtitle && (
              <p className="text-xs text-slate-600 mt-0.5 leading-relaxed line-clamp-2">
                {subtitle}
              </p>
            )}
          </div>
        </div>

        {statusSlot && (
          <div className="flex items-center shrink-0 self-start sm:self-center">
            {statusSlot}
          </div>
        )}
      </div>
    </div>
  );
};
