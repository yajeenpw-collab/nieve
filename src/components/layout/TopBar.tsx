import React, { useEffect, useState } from 'react';
import { Menu, Search, Bell, Sparkles, ArrowUpRight, GraduationCap } from 'lucide-react';
import { useNavigation } from '../../context/NavigationContext';
import { useUserPreferences } from '../../context/UserPreferencesContext';
import { useClassesState } from '../../views/classes/ClassesStateContext';
import { Breadcrumbs } from '../ui/Breadcrumbs';
import { Avatar } from '../ui/Avatar';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { Modal } from '../ui/Modal';
import { NAVIGATION_ITEMS } from '../../config/navigation';

export const TopBar: React.FC = () => {
  const {
    setMobileMenuOpen,
    breadcrumbs,
    setActiveSection,
    activeSection,
    currentSectionMeta,
  } = useNavigation();

  const { myClass } = useUserPreferences();
  const { setSelectedGrade, resetToGrade } = useClassesState();

  const [searchOpen, setSearchOpen] = useState(false);
  const [quickSearchInput, setQuickSearchInput] = useState('');
  const [notificationsOpen, setNotificationsOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const filteredSections = NAVIGATION_ITEMS.filter(
    (item) =>
      item.label.toLowerCase().includes(quickSearchInput.toLowerCase()) ||
      item.description.toLowerCase().includes(quickSearchInput.toLowerCase())
  );

  const isClassesSection = activeSection === 'classes';

  return (
    <>
      <header
        id="app-topbar"
        className="w-full max-w-full min-w-0 box-border min-h-14 sm:min-h-16 pt-[env(safe-area-inset-top)] border-b border-slate-200/90 bg-white/95 backdrop-blur-md px-3 sm:px-6 flex items-center justify-between gap-1.5 sm:gap-2 sticky top-0 z-30 transition-all shrink-0"
      >
        {/* Left Side: Mobile Menu Button & Single Section Context */}
        <div className="flex items-center gap-2 sm:gap-4 min-w-0 flex-1">
          <button
            onClick={() => setMobileMenuOpen(true)}
            className="lg:hidden p-2 -ml-1 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors shrink-0"
            aria-label="Open mobile menu"
          >
            <Menu className="w-5 h-5" />
          </button>

          <div className="hidden sm:flex items-center min-w-0">
            {isClassesSection ? (
              <span className="text-sm font-bold text-slate-900 tracking-tight whitespace-nowrap">
                Classes
              </span>
            ) : (
              <Breadcrumbs items={breadcrumbs} onNavigate={setActiveSection} />
            )}
          </div>

          <div className="sm:hidden flex flex-1 items-center min-w-0">
            <span className="font-bold text-sm text-slate-900 truncate">
              {currentSectionMeta.label}
            </span>
          </div>
        </div>

        {/* Right Side: Global Search Trigger, Quick Actions, Profile Preview */}
        <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
          {/* Quick Search Trigger */}
          <button
            onClick={() => setSearchOpen(true)}
            className="flex items-center justify-center gap-2 p-2 sm:px-3 sm:py-1.5 w-9 h-9 sm:w-auto sm:h-auto min-h-[36px] rounded-lg border border-slate-200 bg-slate-50/70 hover:bg-slate-100/80 text-slate-600 hover:text-slate-700 text-xs transition-colors shadow-2xs shrink-0 whitespace-nowrap"
            title="Search sections and tools (Ctrl + K)"
            aria-label="Search modules"
          >
            <Search className="w-3.5 h-3.5 text-slate-600 shrink-0" />
            <span className="hidden md:inline text-slate-600">Search modules...</span>
            <kbd className="hidden md:inline-block px-1.5 py-0.5 text-[10px] font-mono bg-white border border-slate-200 rounded text-slate-600">
              ⌘K
            </kbd>
          </button>

          {/* Quick Jump to NIEVE AI trigger */}
          <button
            type="button"
            onClick={() => setActiveSection('nieve-ai')}
            className={`inline-flex items-center justify-center gap-1.5 px-2.5 sm:px-3 py-1.5 min-h-[34px] rounded-lg text-xs font-medium whitespace-nowrap shrink-0 transition-all duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 active:scale-[0.98] ${
              activeSection === 'nieve-ai'
                ? 'bg-blue-600 hover:bg-blue-700 text-white shadow-xs hover:shadow border border-blue-600 hover:border-blue-700'
                : 'bg-blue-50/80 hover:bg-blue-100 text-blue-700 border border-blue-100/60'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5 shrink-0" />
            <span>NIEVE AI</span>
          </button>

          {/* Desktop/Tablet My Class quick-access pill (mobile renders cleanly beside board switcher) */}
          {myClass && (
            <div className="hidden sm:flex shrink-0">
              <Button
                variant="subtle"
                size="sm"
                leftIcon={<GraduationCap className="w-3.5 h-3.5 shrink-0" />}
                onClick={() => {
                  resetToGrade();
                  setSelectedGrade(myClass);
                  setActiveSection('classes');
                }}
                className="whitespace-nowrap shrink-0"
              >
                {myClass.name}
              </Button>
            </div>
          )}

          {/* Notification Trigger */}
          <button
            onClick={() => setNotificationsOpen(true)}
            className="hidden sm:inline-flex p-2 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors relative shrink-0"
            title="System updates"
            aria-label="System notifications"
          >
            <Bell className="w-4 h-4" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-blue-500 rounded-full ring-2 ring-white" />
          </button>

          {/* User Profile trigger */}
          <button
            onClick={() => setActiveSection('profile')}
            className="flex items-center gap-2 p-0.5 sm:px-2.5 sm:py-1 rounded-lg hover:bg-slate-100 transition-colors group shrink-0"
            title="Go to Profile"
            aria-label="Go to Profile"
          >
            <Avatar initials="NL" name="Student Learner" size="sm" status="online" />
            <div className="hidden xl:flex flex-col text-left leading-tight">
              <span className="text-xs font-semibold text-slate-800 group-hover:text-blue-600 transition-colors whitespace-nowrap">
                Learner Workspace
              </span>
              <span className="text-[10px] text-slate-600 whitespace-nowrap">Student Account</span>
            </div>
          </button>
        </div>
      </header>

      {/* Global Module Quick Search Modal */}
      <Modal
        isOpen={searchOpen}
        onClose={() => {
          setSearchOpen(false);
          setQuickSearchInput('');
        }}
        title="Quick Module Navigator"
        description="Search through planned sections, learning modules, and tools in NIEVE Learnings."
        size="md"
      >
        <div className="space-y-4">
          <div className="relative">
            <Search className="absolute left-3.5 top-3 w-4 h-4 text-slate-600 pointer-events-none" />
            <input
              type="text"
              value={quickSearchInput}
              onChange={(e) => setQuickSearchInput(e.target.value)}
              placeholder="Type section name (e.g. Mathematics, Tests, Classes)..."
              autoFocus
              className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-colors"
            />
          </div>

          <div className="space-y-1.5 max-h-64 overflow-y-auto pr-1">
            {filteredSections.length > 0 ? (
              filteredSections.map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveSection(item.id);
                    setSearchOpen(false);
                    setQuickSearchInput('');
                  }}
                  className="w-full flex items-center justify-between p-2.5 rounded-xl hover:bg-blue-50/80 border border-transparent hover:border-blue-100 text-left transition-colors group"
                >
                  <div className="flex flex-col">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-slate-900 group-hover:text-blue-700">
                        {item.label}
                      </span>
                      {item.badge && (
                        <Badge variant={item.badgeVariant || 'neutral'} size="sm">
                          {item.badge}
                        </Badge>
                      )}
                    </div>
                    <span className="text-[11px] text-slate-600 leading-normal line-clamp-1">
                      {item.description}
                    </span>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-slate-600 group-hover:text-blue-600 shrink-0" />
                </button>
              ))
            ) : (
              <p className="text-xs text-slate-600 text-center py-6">
                No matching sections found for "{quickSearchInput}".
              </p>
            )}
          </div>
        </div>
      </Modal>

      {/* System Notification Modal */}
      <Modal
        isOpen={notificationsOpen}
        onClose={() => setNotificationsOpen(false)}
        title="Platform Status & Updates"
        description="NIEVE Learnings architectural foundation readiness updates."
        size="sm"
      >
        <div className="space-y-3 py-1">
          <div className="p-3 rounded-xl bg-blue-50/70 border border-blue-100 text-xs text-blue-900 leading-relaxed">
            <span className="font-bold block text-blue-950 mb-1">Architecture Initialized</span>
            NIEVE Learnings project foundation is active. Modular hooks and reusable UI components are prepared for future section expansions.
          </div>
          <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-600 leading-relaxed">
            <span className="font-semibold block text-slate-800 mb-0.5">Design System Ready</span>
            Reusable buttons, cards, badges, modal dialogs, and breadcrumb trails are strictly configured.
          </div>
        </div>
      </Modal>
    </>
  );
};
