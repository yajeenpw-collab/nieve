import React from 'react';
import { X, GraduationCap, User } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useNavigation } from '../../context/NavigationContext';
import { useUserPreferences } from '../../context/UserPreferencesContext';
import { DRAWER_NAV_GROUPS } from '../../config/navigation';
import { BrandLogo } from '../brand/BrandLogo';
import { NavIcon } from '../common/NavIcon';
import { Badge } from '../ui/Badge';
import { formatBoardClassLabel } from '../../utils/homeProgress';
import { PWAInstallButton } from '../pwa/PWAInstallButton';

export const MobileNav: React.FC = () => {
  const { mobileMenuOpen, setMobileMenuOpen, activeSection, setActiveSection } = useNavigation();
  const { board, myClass } = useUserPreferences();

  const boardClassLabel = formatBoardClassLabel(board, myClass);
  const isProfileActive = activeSection === 'profile';

  return (
    <AnimatePresence>
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setMobileMenuOpen(false)}
            className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs"
          />

          {/* Drawer Menu */}
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 280 }}
            className="relative w-4/5 max-w-xs bg-white h-dvh max-h-dvh shadow-2xl flex flex-col z-10 overflow-hidden pt-[env(safe-area-inset-top)]"
          >
            {/* Drawer Header */}
            <div className="h-14 sm:h-16 flex items-center justify-between px-4 border-b border-slate-100 shrink-0">
              <BrandLogo size="md" />
              <button
                onClick={() => setMobileMenuOpen(false)}
                className="p-2 rounded-lg text-slate-600 hover:text-slate-800 hover:bg-slate-100 transition-colors"
                aria-label="Close navigation"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Scrollable Navigation Links */}
            <div className="flex-1 min-h-0 overflow-y-auto px-3 py-4 space-y-6">
              {DRAWER_NAV_GROUPS.map((group) => (
                <div key={group.id} className="space-y-1">
                  <div className="px-3 pb-1.5">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                      {group.label}
                    </span>
                  </div>

                  {group.items.map((item) => {
                    const isActive = activeSection === item.id;
                    return (
                      <button
                        key={item.id}
                        onClick={() => setActiveSection(item.id)}
                        className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-medium transition-all ${
                          isActive
                            ? 'bg-blue-50 text-blue-700 font-semibold border border-blue-100/80 shadow-2xs'
                            : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100/80'
                        }`}
                      >
                        <NavIcon
                          name={item.iconName}
                          className={`w-4 h-4 shrink-0 ${
                            isActive ? 'text-blue-600' : 'text-slate-600'
                          }`}
                        />
                        <span className="truncate flex-1 text-left">{item.label}</span>
                        {item.badge && (
                          <Badge
                            variant="neutral"
                            size="sm"
                            className="scale-90 shrink-0"
                          >
                            {item.badge}
                          </Badge>
                        )}
                      </button>
                    );
                  })}
                </div>
              ))}
            </div>

            {/* Student Active Board & Class Context Footer + Profile Link */}
            <div className="p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] border-t border-slate-100 bg-slate-50/70 shrink-0 space-y-2">
              <div className="flex items-center gap-2.5 px-2.5 py-2 rounded-lg bg-white border border-slate-200/80">
                <GraduationCap className="w-4 h-4 text-blue-600 shrink-0" />
                <div className="flex flex-col min-w-0">
                  <span className="text-xs font-bold text-slate-900 truncate">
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
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
