import React from 'react';

interface BrandLogoProps {
  collapsed?: boolean;
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  collapsed = false,
  className = '',
  size = 'md',
}) => {
  const sizeClasses = {
    sm: 'text-base',
    md: 'text-lg',
    lg: 'text-2xl',
  };

  const markSizeClasses = {
    sm: 'w-7 h-7 text-xs',
    md: 'w-8 h-8 text-sm',
    lg: 'w-10 h-10 text-base',
  };

  return (
    <div id="brand-logo-container" className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      {/* Clean geometric monogram badge representing the temporary logo slot */}
      <div
        id="brand-logo-emblem"
        className={`flex items-center justify-center font-bold rounded-lg border border-blue-200 bg-gradient-to-br from-blue-50 to-blue-100/70 text-blue-700 shadow-xs shrink-0 transition-transform ${markSizeClasses[size]}`}
        title="NIEVE Learnings (Logo slot)"
      >
        <span className="tracking-tighter">N</span>
      </div>

      {!collapsed && (
        <div id="brand-logo-text" className="flex flex-col leading-tight">
          <div className={`flex items-center gap-1 font-bold ${sizeClasses[size]}`}>
            {/* Subtle blue visual preference for the word NIEVE */}
            <span className="text-blue-600 tracking-tight">NIEVE</span>
            <span className="text-slate-800 tracking-tight font-semibold">Learnings</span>
          </div>
          {size === 'lg' && (
            <span className="text-[11px] font-medium uppercase tracking-wider text-slate-600">
              Educational Platform
            </span>
          )}
        </div>
      )}
    </div>
  );
};
