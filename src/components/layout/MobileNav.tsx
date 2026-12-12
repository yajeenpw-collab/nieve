import React from 'react';
import { X, Layers } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useNavigation } from '../../context/NavigationContext';
import { NAVIGATION_ITEMS, NAV_GROUP_LABELS } from '../../config/navigation';
import { BrandLogo } from '../brand/BrandLogo';
import { NavIcon } from '../common/NavIcon';
import { Badge } from '../ui/Badge';
import { NavGroup, NavItem } from '../../types';

export const MobileNav: React.FC = () => {
  const { mobileMenuOpen, setMobileMenuOpen, activeSection, setActiveSection } = useNavigation();

  const groups: NavGroup[] = ['core', 'academic', 'assessment', 'tools'];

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
            className="relative w-4/5 max-w-xs bg-white h-full shadow-2xl flex flex-col z-10"
          >
            {/* Drawer Header */}
            <div className="h-16 flex items-center justify-between px-4 border-b border-slate-100">
              <BrandLogo size="md" />
              <button
                onClick={() => setMobileMenuOpen(false)}
                className="p-1.5 rounded-lg text-slate-600 hover:text-slate-700 hover:bg-slate-100 transition-colors"
                aria-label="Close navigation"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Navigation Links */}
            <div className="flex-1 overflow-y-auto px-3 py-4 space-y-6">
              {groups.map((groupKey) => {
                const items = NAVIGATION_ITEMS.filter((item) => item.group === groupKey);
                if (items.length === 0) return null;

                return (
                  <div key={groupKey} className="space-y-1">
                    <div className="px-3 pb-1.5">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-slate-600">
                        {NAV_GROUP_LABELS[groupKey]}
                      </span>
                    </div>

                    {items.map((item: NavItem) => {
                      const isActive = activeSection === item.id;
                      return (
                        <button
                          key={item.id}
                          onClick={() => {
                            setActiveSection(item.id);
                          }}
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
                              variant={item.badgeVariant || 'neutral'}
                              size="sm"
                              className="scale-90"
                            >
                              {item.badge}
                            </Badge>
                          )}
                        </button>
                      );
                    })}
                  </div>
                );
              })}
            </div>

            {/* Drawer Footer */}
            <div className="p-4 border-t border-slate-100 bg-slate-50/70">
              <div className="flex items-center gap-2 text-xs text-slate-600">
                <Layers className="w-4 h-4 text-blue-600" />
                <span className="font-medium text-slate-700">NIEVE Learnings Foundation</span>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
