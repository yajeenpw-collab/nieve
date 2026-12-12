import React from 'react';
import { Badge } from './Badge';

export interface SectionHeaderProps {
  title: string;
  description?: string;
  badge?: string;
  badgeVariant?: 'brand' | 'info' | 'success' | 'warning' | 'neutral';
  category?: string;
  actions?: React.ReactNode;
  className?: string;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  title,
  description,
  badge,
  badgeVariant = 'brand',
  category,
  actions,
  className = '',
}) => {
  return (
    <div
      id={`section-header-${title.toLowerCase().replace(/\s+/g, '-')}`}
      className={`flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 border-b border-slate-200/80 ${className}`}
    >
      <div className="flex flex-col gap-1">
        {category && (
          <div className="flex items-center gap-2">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-blue-600">
              {category}
            </span>
          </div>
        )}
        <div className="flex items-center gap-3 flex-wrap">
          <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
            {title}
          </h1>
          {badge && (
            <Badge variant={badgeVariant} size="sm">
              {badge}
            </Badge>
          )}
        </div>
        {description && (
          <p className="text-xs sm:text-sm text-slate-600 max-w-2xl leading-relaxed">
            {description}
          </p>
        )}
      </div>

      {actions && (
        <div className="flex items-center gap-2.5 shrink-0 self-start md:self-center">
          {actions}
        </div>
      )}
    </div>
  );
};
