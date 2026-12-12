export type SectionId =
  | 'home'
  | 'study'
  | 'classes'
  | 'mathematics'
  | 'textbook-learning'
  | 'nieve-ai'
  | 'practice'
  | 'tests'
  | 'question-bank'
  | 'profile';

export type NavGroup = 'core' | 'academic' | 'assessment' | 'tools';

export interface NavItem {
  id: SectionId;
  label: string;
  shortLabel?: string;
  description: string;
  group: NavGroup;
  iconName: string;
  badge?: string;
  badgeVariant?: 'brand' | 'info' | 'success' | 'warning' | 'neutral';
  isNew?: boolean;
}

export interface BreadcrumbItem {
  label: string;
  sectionId?: SectionId;
  active?: boolean;
}

export interface SectionArchitecture {
  id: SectionId;
  title: string;
  subtitle: string;
  category: string;
  plannedSubModules: Array<{
    name: string;
    description: string;
    targetComponent: string;
  }>;
  technicalReadiness: {
    stateManagement: string;
    componentSlot: string;
    responsiveSupport: string;
  };
}

export interface UserProfilePreview {
  name: string;
  role: string;
  gradeLevel?: string;
  avatarInitials: string;
}
