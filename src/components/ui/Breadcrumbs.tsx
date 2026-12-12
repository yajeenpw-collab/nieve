import React from 'react';
import { ChevronRight, Home } from 'lucide-react';
import { BreadcrumbItem, SectionId } from '../../types';

export interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  onNavigate?: (sectionId: SectionId) => void;
  className?: string;
}

export const Breadcrumbs: React.FC<BreadcrumbsProps> = ({
  items,
  onNavigate,
  className = '',
}) => {
  return (
    <nav aria-label="Breadcrumb" className={`flex items-center space-x-1.5 text-xs text-slate-600 ${className}`}>
      <button
        onClick={() => onNavigate?.('home')}
        className="flex items-center gap-1 hover:text-blue-600 transition-colors p-1 rounded hover:bg-slate-100/80"
        title="Go to Home"
      >
        <Home className="w-3.5 h-3.5 text-slate-600" />
      </button>

      {items.map((item, index) => {
        const isLast = index === items.length - 1;
        return (
          <React.Fragment key={index}>
            <ChevronRight className="w-3 h-3 text-slate-600 shrink-0" />
            {isLast || !item.sectionId ? (
              <span className={`font-semibold ${isLast ? 'text-slate-900' : 'text-slate-600'}`}>
                {item.label}
              </span>
            ) : (
              <button
                onClick={() => item.sectionId && onNavigate?.(item.sectionId)}
                className="hover:text-blue-600 transition-colors font-medium hover:underline underline-offset-2"
              >
                {item.label}
              </button>
            )}
          </React.Fragment>
        );
      })}
    </nav>
  );
};
