import React from 'react';
import { ChevronLeft, ChevronRight, GraduationCap, User } from 'lucide-react';
import { useNavigation } from '../../context/NavigationContext';
import { useUserPreferences } from '../../context/UserPreferencesContext';
import { DRAWER_NAV_GROUPS } from '../../config/navigation';
import { BrandLogo } from '../brand/BrandLogo';
import { NavIcon } from '../common/NavIcon';
import { Badge } from '../ui/Badge';
import { formatBoardClassLabel } from '../../utils/homeProgress';
import { PWAInstallButton } from '../pwa/PWAInstallButton';

export const Sidebar: React.FC = () => {
  const { activeSection, setActiveSection, sidebarCollapsed, toggleSidebar } = useNavigation();
  const { board, myClass } = useUserPreferences();

  const boardClassLabel = formatBoardClassLabel(board, myClass);
  const isProfileActive = activeSection === 'profile';

  return (
    <aside
      id="app-sidebar"
      className={`hidden lg:flex flex-col border-r border-slate-200/90 bg-white transition-all duration-200 ease-in-out shrink-0 z-20 ${
        sidebarCollapsed ? 'w-20' : 'w-64'
      }`}
    >
      {/* Sidebar Header */}
      <div className="h-16 flex items-center justify-between px-4 border-b border-slate-100 shrink-0">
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
      <div className="flex-1 min-h-0 overflow-y-auto px-3 py-4 space-y-6">
        {DRAWER_NAV_GROUPS.map((group) => (
          <div key={group.id} className="space-y-1">
            {!sidebarCollapsed && (
              <div className="px-3 pb-1.5">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                  {group.label}
                </span>
              </div>
            )}

            {group.items.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  id={`nav-item-${item.id}`}
                  onClick={() => setActiveSection(item.id)}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-medium transition-all group relative select-none ${
                    isActive
                      ? 'bg-blue-50/90 text-blue-700 font-semibold shadow-2xs'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100/80'
                  }`}
                  title={sidebarCollapsed ? item.label : undefined}
                >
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
                          variant="neutral"
                          size="sm"
                          className="ml-2 scale-90 origin-right shrink-0"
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
        ))}
      </div>

      {/* Student Active Board & Class Context Footer + Profile Link */}
      <div className="p-3 border-t border-slate-100 bg-slate-50/60 shrink-0 space-y-2">
        {!sidebarCollapsed ? (
          <>
            <div className="flex items-center gap-2.5 px-2.5 py-2 rounded-lg bg-white border border-slate-200/80">
              <GraduationCap className="w-4 h-4 text-blue-600 shrink-0" />
              <div className="flex flex-col min-w-0">
                <span className="text-[11px] font-bold text-slate-900 truncate">
                  {boardClassLabel}
                </span>
                <span className="text-[10px] text-slate-500 truncate">
                  Active Curriculum
                </span>
              </div>
            </div>
            <PWAInstallButton />
            <button
              onClick={() => setActiveSection('profile')}
              className={`w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-xs font-semibold transition-colors ${
                isProfileActive
                  ? 'bg-blue-50 text-blue-700'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              <User className="w-4 h-4 shrink-0" />
              <span className="truncate">Profile</span>
            </button>
          </>
        ) : (
          <>
            <PWAInstallButton collapsed />
            <button
              onClick={() => setActiveSection('profile')}
              className={`w-full flex justify-center py-2 rounded-lg transition-colors ${
                isProfileActive
                  ? 'bg-blue-50 text-blue-700'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}
              title={`Profile (${boardClassLabel})`}
              aria-label="Profile"
            >
              <User className="w-4 h-4" />
            </button>
          </>
        )}
      </div>
    </aside>
  );
};
