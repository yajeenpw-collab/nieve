import React from 'react';
import { ChevronLeft, ChevronRight, Layers } from 'lucide-react';
import { useNavigation } from '../../context/NavigationContext';
import { NAVIGATION_ITEMS, NAV_GROUP_LABELS } from '../../config/navigation';
import { BrandLogo } from '../brand/BrandLogo';
import { NavIcon } from '../common/NavIcon';
import { Badge } from '../ui/Badge';
import { NavGroup, NavItem } from '../../types';

export const Sidebar: React.FC = () => {
  const { activeSection, setActiveSection, sidebarCollapsed, toggleSidebar } = useNavigation();

  const groups: NavGroup[] = ['core', 'academic', 'assessment', 'tools'];

  return (
    <aside
      id="app-sidebar"
      className={`hidden lg:flex flex-col border-r border-slate-200/90 bg-white transition-all duration-200 ease-in-out shrink-0 z-20 ${
        sidebarCollapsed ? 'w-20' : 'w-64'
      }`}
    >
      {/* Sidebar Header */}
      <div className="h-16 flex items-center justify-between px-4 border-b border-slate-100">
        <BrandLogo collapsed={sidebarCollapsed} size="md" />
        <button
          onClick={toggleSidebar}
          className="p-1.5 rounded-lg text-slate-600 hover:text-slate-700 hover:bg-slate-100 transition-colors"
          title={sidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          aria-label={sidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          {sidebarCollapsed ? (
            <ChevronRight className="w-4 h-4" />
          ) : (
            <ChevronLeft className="w-4 h-4" />
          )}
        </button>
      </div>

      {/* Navigation List */}
      <div className="flex-1 overflow-y-auto px-3 py-4 space-y-6">
        {groups.map((groupKey) => {
          const items = NAVIGATION_ITEMS.filter((item) => item.group === groupKey);
          if (items.length === 0) return null;

          return (
            <div key={groupKey} className="space-y-1">
              {!sidebarCollapsed && (
                <div className="px-3 pb-1.5">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-600">
                    {NAV_GROUP_LABELS[groupKey]}
                  </span>
                </div>
              )}

              {items.map((item: NavItem) => {
                const isActive = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    id={`nav-item-${item.id}`}
                    onClick={() => setActiveSection(item.id)}
                    className={`w-full flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-medium transition-all group relative select-none ${
                      isActive
                        ? 'bg-blue-50/90 text-blue-700 font-semibold shadow-2xs'
                        : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100/80'
                    }`}
                    title={sidebarCollapsed ? item.label : undefined}
                  >
                    {/* Active accent pill on left border */}
                    {isActive && (
                      <span className="absolute left-0 top-1.5 bottom-1.5 w-1 bg-blue-600 rounded-r-full" />
                    )}

                    <NavIcon
                      name={item.iconName}
                      className={`w-4 h-4 shrink-0 transition-colors ${
                        isActive
                          ? 'text-blue-600'
                          : 'text-slate-600 group-hover:text-slate-700'
                      }`}
                    />

                    {!sidebarCollapsed && (
                      <div className="flex items-center justify-between w-full overflow-hidden">
                        <span className="truncate">{item.label}</span>
                        {item.badge && (
                          <Badge
                            variant={item.badgeVariant || 'neutral'}
                            size="sm"
                            className="ml-2 scale-90 origin-right"
                          >
                            {item.badge}
                          </Badge>
                        )}
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          );
        })}
      </div>

      {/* Footer Foundation Info */}
      <div className="p-3 border-t border-slate-100 bg-slate-50/50">
        {!sidebarCollapsed ? (
          <div className="flex items-center gap-2.5 px-2 py-1.5 rounded-lg bg-blue-50/60 border border-blue-100/80 text-blue-800">
            <Layers className="w-4 h-4 text-blue-600 shrink-0" />
            <div className="flex flex-col min-w-0">
              <span className="text-[11px] font-bold truncate">Architecture Ready</span>
              <span className="text-[10px] text-blue-700/80 truncate">Modular Foundation v1.0</span>
            </div>
          </div>
        ) : (
          <div className="flex justify-center py-1 text-blue-600" title="Architecture Ready (v1.0)">
            <Layers className="w-5 h-5" />
          </div>
        )}
      </div>
    </aside>
  );
};
