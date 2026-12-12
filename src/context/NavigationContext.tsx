import React, { createContext, useCallback, useContext, useState, useMemo } from 'react';
import { BreadcrumbItem, NavItem, SectionArchitecture, SectionId } from '../types';
import { NAVIGATION_ITEMS, SECTION_ARCHITECTURES } from '../config/navigation';

interface NavigationContextType {
  activeSection: SectionId;
  setActiveSection: (id: SectionId) => void;
  sidebarCollapsed: boolean;
  setSidebarCollapsed: React.Dispatch<React.SetStateAction<boolean>>;
  toggleSidebar: () => void;
  mobileMenuOpen: boolean;
  setMobileMenuOpen: (open: boolean) => void;
  breadcrumbs: BreadcrumbItem[];
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  currentSectionMeta: NavItem;
  currentArchitecture: SectionArchitecture;
}

const NavigationContext = createContext<NavigationContextType | undefined>(undefined);

export const NavigationProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [activeSection, setActiveSectionState] = useState<SectionId>('home');
  const [sidebarCollapsed, setSidebarCollapsed] = useState<boolean>(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
  const [searchQuery, setSearchQuery] = useState<string>('');

  const setActiveSection = useCallback((id: SectionId) => {
    setActiveSectionState(id);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const toggleSidebar = useCallback(() => {
    setSidebarCollapsed((prev) => !prev);
  }, []);

  const currentSectionMeta = useMemo(() => {
    return (
      NAVIGATION_ITEMS.find((item) => item.id === activeSection) || NAVIGATION_ITEMS[0]
    );
  }, [activeSection]);

  const currentArchitecture = useMemo(() => {
    return SECTION_ARCHITECTURES[activeSection] || SECTION_ARCHITECTURES['home'];
  }, [activeSection]);

  const breadcrumbs = useMemo<BreadcrumbItem[]>(() => {
    if (activeSection === 'home') {
      return [{ label: 'Home', sectionId: 'home', active: true }];
    }
    return [
      { label: 'Platform', sectionId: 'home' },
      { label: currentSectionMeta.label, sectionId: activeSection, active: true },
    ];
  }, [activeSection, currentSectionMeta]);

  const value = {
    activeSection,
    setActiveSection,
    sidebarCollapsed,
    setSidebarCollapsed,
    toggleSidebar,
    mobileMenuOpen,
    setMobileMenuOpen,
    breadcrumbs,
    searchQuery,
    setSearchQuery,
    currentSectionMeta,
    currentArchitecture,
  };

  return <NavigationContext.Provider value={value}>{children}</NavigationContext.Provider>;
};

export const useNavigation = (): NavigationContextType => {
  const context = useContext(NavigationContext);
  if (!context) {
    throw new Error('useNavigation must be used within a NavigationProvider');
  }
  return context;
};
