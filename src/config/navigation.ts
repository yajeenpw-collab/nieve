import { NavItem, SectionArchitecture, SectionId } from '../types';

export const NAVIGATION_ITEMS: NavItem[] = [
  {
    id: 'home',
    label: 'Home',
    shortLabel: 'Home',
    description: 'Central learning launchpad and foundational workspace',
    group: 'core',
    iconName: 'LayoutDashboard',
  },
  {
    id: 'study',
    label: 'Study',
    shortLabel: 'Study',
    description: 'Structured daily learning paths, syllabi, and study planners',
    group: 'academic',
    iconName: 'BookOpen',
  },
  {
    id: 'classes',
    label: 'Classes',
    shortLabel: 'Classes',
    description: 'Live sessions, subject schedules, and interactive lecture modules',
    group: 'academic',
    iconName: 'GraduationCap',
  },
  {
    id: 'mathematics',
    label: 'Mathematics',
    shortLabel: 'Math',
    description: 'Dedicated mathematical curriculum, formulas, drills, and problem sets',
    group: 'academic',
    iconName: 'Calculator',
    badge: 'Core',
    badgeVariant: 'brand',
  },
  {
    id: 'textbook-learning',
    label: 'Textbook Learning',
    shortLabel: 'Textbooks',
    description: 'Digital textbooks, chapter-wise notes, and reading references',
    group: 'academic',
    iconName: 'Library',
  },
  {
    id: 'nieve-ai',
    label: 'NIEVE AI',
    shortLabel: 'AI Tutor',
    description: 'Personalized AI assistant and intelligent learning companion placeholder',
    group: 'tools',
    iconName: 'Sparkles',
    badge: 'Preview',
    badgeVariant: 'info',
    isNew: true,
  },
  {
    id: 'practice',
    label: 'Practice',
    shortLabel: 'Practice',
    description: 'Self-paced exercises, concept reinforcement, and flashcard modules',
    group: 'assessment',
    iconName: 'Flame',
  },
  {
    id: 'tests',
    label: 'Tests',
    shortLabel: 'Tests',
    description: 'Timed mock tests, unit assessments, and standardized exam simulations',
    group: 'assessment',
    iconName: 'Award',
  },
  {
    id: 'question-bank',
    label: 'Question Bank',
    shortLabel: 'Q-Bank',
    description: 'Comprehensive repository of previous years questions and curated problems',
    group: 'assessment',
    iconName: 'Database',
  },
  {
    id: 'profile',
    label: 'Profile',
    shortLabel: 'Profile',
    description: 'Student profile, grade preferences, learning metrics, and account settings',
    group: 'tools',
    iconName: 'User',
  },
];

export const NAV_GROUP_LABELS: Record<string, string> = {
  core: 'Overview',
  academic: 'Academic Learning',
  assessment: 'Assessment & Practice',
  tools: 'Intelligence & Account',
};

export interface DrawerNavGroup {
  id: 'learn' | 'practice-ai';
  label: string;
  items: Array<{
    id: SectionId;
    label: string;
    iconName: string;
    badge?: string;
  }>;
}

export const DRAWER_NAV_GROUPS: DrawerNavGroup[] = [
  {
    id: 'learn',
    label: 'LEARN',
    items: [
      { id: 'home', label: 'Home', iconName: 'LayoutDashboard' },
      { id: 'classes', label: 'Classes', iconName: 'GraduationCap' },
    ],
  },
  {
    id: 'practice-ai',
    label: 'PRACTICE & AI',
    items: [
      { id: 'practice', label: 'Practice', iconName: 'Flame', badge: 'Soon' },
      { id: 'tests', label: 'Tests', iconName: 'Award', badge: 'Soon' },
      { id: 'nieve-ai', label: 'NIEVE AI', iconName: 'Sparkles', badge: 'Soon' },
    ],
  },
];

export const SECTION_ARCHITECTURES: Record<SectionId, SectionArchitecture> = {
  home: {
    id: 'home',
    title: 'Home Foundation',
    subtitle: 'NIEVE Learnings central dashboard and platform overview foundation',
    category: 'Core Workspace',
    plannedSubModules: [
      { name: 'Active Learning Pathway', description: 'Real-time daily learning progress and quick continuations', targetComponent: 'HomeActivePath' },
      { name: 'Schedule & Upcoming Classes', description: 'Integrated timetable preview and session reminders', targetComponent: 'HomeScheduleWidget' },
      { name: 'Quick Practice Hub', description: 'Daily recommended drills and revision highlights', targetComponent: 'HomeQuickPractice' },
      { name: 'Performance Glance', description: 'High-level metric milestones and test readiness indicators', targetComponent: 'HomeMetricsGlance' },
    ],
    technicalReadiness: {
      stateManagement: 'Ready for HomeStateContext integration',
      componentSlot: '/src/views/HomeView.tsx',
      responsiveSupport: 'Mobile full-stack, Tablet 2-col, Desktop 3-col modular grid',
    },
  },
  study: {
    id: 'study',
    title: 'Study Module',
    subtitle: 'Curriculum roadmap, syllabus tracker, and conceptual study plans',
    category: 'Academic Core',
    plannedSubModules: [
      { name: 'Subject Syllabus Index', description: 'Structured chapter breakdown by academic curriculum', targetComponent: 'SyllabusExplorer' },
      { name: 'Study Planner & Timetable', description: 'Goal-setting and milestone pacing calendar', targetComponent: 'StudyPlanner' },
      { name: 'Revision Notebook', description: 'Key summary cards and bookmark organizer', targetComponent: 'RevisionOrganizer' },
    ],
    technicalReadiness: {
      stateManagement: 'Ready for StudyModuleContext integration',
      componentSlot: '/src/views/StudyView.tsx',
      responsiveSupport: 'Split view explorer with collapsible outline on mobile',
    },
  },
  classes: {
    id: 'classes',
    title: 'Classes Module',
    subtitle: 'Classroom schedules, recorded sessions, and subject cohort management',
    category: 'Academic Core',
    plannedSubModules: [
      { name: 'Live & Upcoming Lectures', description: 'Classroom timetable with countdown and join triggers', targetComponent: 'ClassScheduleGrid' },
      { name: 'Recorded Archive', description: 'Video lesson catalog sorted by topic and instructor', targetComponent: 'ClassArchiveList' },
      { name: 'Class Discussion Board', description: 'Peer-to-peer and educator Q&A threads', targetComponent: 'ClassDiscussion' },
    ],
    technicalReadiness: {
      stateManagement: 'Ready for ClassScheduleContext',
      componentSlot: '/src/views/ClassesView.tsx',
      responsiveSupport: 'Card list on mobile, comprehensive agenda on desktop',
    },
  },
  mathematics: {
    id: 'mathematics',
    title: 'Mathematics Module',
    subtitle: 'Dedicated mathematical curriculum, theorem guides, step-by-step problem sets',
    category: 'Academic Core',
    plannedSubModules: [
      { name: 'Arithmetic & Algebra', description: 'Foundational expressions, polynomials, and equations', targetComponent: 'AlgebraModule' },
      { name: 'Geometry & Trigonometry', description: 'Spatial reasoning, proof trees, and trigonometric identities', targetComponent: 'GeometryModule' },
      { name: 'Calculus & Statistics', description: 'Differential/integral calculus and data probability', targetComponent: 'CalculusModule' },
      { name: 'Formula Reference Desk', description: 'Interactive formula sheet with search and unit calculators', targetComponent: 'FormulaDesk' },
    ],
    technicalReadiness: {
      stateManagement: 'Ready for MathDrillContext & KaTeX/Formula engine',
      componentSlot: '/src/views/MathematicsView.tsx',
      responsiveSupport: 'Adaptive formula canvas with touch-friendly step navigation',
    },
  },
  'textbook-learning': {
    id: 'textbook-learning',
    title: 'Textbook Learning Module',
    subtitle: 'Standardized digital textbooks, annotated reading, and glossary references',
    category: 'Academic Core',
    plannedSubModules: [
      { name: 'Digital Reader', description: 'Distraction-free textbook reader with font and layout controls', targetComponent: 'TextbookReader' },
      { name: 'Chapter Highlights & Annotations', description: 'User-saved passages, margin notes, and term definitions', targetComponent: 'AnnotationManager' },
      { name: 'Key Concepts & Summary Sheets', description: 'Auto-synthesized quick revision points per chapter', targetComponent: 'ChapterSummaries' },
    ],
    technicalReadiness: {
      stateManagement: 'Ready for TextbookReaderContext',
      componentSlot: '/src/views/TextbookLearningView.tsx',
      responsiveSupport: 'Full-width reader with side drawer notes on desktop',
    },
  },
  'nieve-ai': {
    id: 'nieve-ai',
    title: 'NIEVE AI Companion',
    subtitle: 'Intelligent learning assistant, concept explainer, and personalized tutor shell',
    category: 'Intelligence & Tools',
    plannedSubModules: [
      { name: 'AI Tutor Chat Workspace', description: 'Step-by-step Socratic inquiry and concept breakdown', targetComponent: 'AITutorChat' },
      { name: 'Smart Doubt Resolution', description: 'Instant photo / text problem explainer shell', targetComponent: 'DoubtSolver' },
      { name: 'Personalized Revision Generator', description: 'Custom quiz generation tailored to student weaknesses', targetComponent: 'CustomQuizGen' },
    ],
    technicalReadiness: {
      stateManagement: 'Prepared for AI service hook & chat stream handler',
      componentSlot: '/src/views/NieveAIView.tsx',
      responsiveSupport: 'Conversational chat layout with bottom floating input bar',
    },
  },
  practice: {
    id: 'practice',
    title: 'Practice & Reinforcement',
    subtitle: 'Adaptive exercise sessions, flashcards, and concept mastery drills',
    category: 'Assessment & Practice',
    plannedSubModules: [
      { name: 'Topic-Wise Drills', description: 'Targeted micro-questions sorted by difficulty levels', targetComponent: 'PracticeDrillRunner' },
      { name: 'Concept Flashcards', description: 'Spaced repetition flashcards for rapid memorization', targetComponent: 'FlashcardDeck' },
      { name: 'Daily Streak & Mastery Matrix', description: 'Skill tree visualization showing competency scores', targetComponent: 'MasteryMatrix' },
    ],
    technicalReadiness: {
      stateManagement: 'Ready for PracticeSessionContext',
      componentSlot: '/src/views/PracticeView.tsx',
      responsiveSupport: 'Single-question focus mode optimized for touch interaction',
    },
  },
  tests: {
    id: 'tests',
    title: 'Tests & Examinations',
    subtitle: 'Timed mock assessments, standardized benchmarks, and diagnostic reporting',
    category: 'Assessment & Practice',
    plannedSubModules: [
      { name: 'Exam Room (Timed Simulator)', description: 'Full-screen test environment with timer and section navigation', targetComponent: 'ExamSimulator' },
      { name: 'Scorecard & Analytics', description: 'In-depth accuracy analysis, time-spent graphs, and answer keys', targetComponent: 'TestAnalytics' },
      { name: 'Previous Test History', description: 'Chronological test submissions with re-attempt capabilities', targetComponent: 'TestHistoryList' },
    ],
    technicalReadiness: {
      stateManagement: 'Ready for TestSessionState & Timer Engine',
      componentSlot: '/src/views/TestsView.tsx',
      responsiveSupport: 'Test palette sidebar with responsive question grid',
    },
  },
  'question-bank': {
    id: 'question-bank',
    title: 'Question Bank Repository',
    subtitle: 'Searchable repository of past exam problems, solution guides, and filters',
    category: 'Assessment & Practice',
    plannedSubModules: [
      { name: 'Question Search & Filter Matrix', description: 'Filter by subject, grade, chapter, year, and difficulty', targetComponent: 'QuestionFilterMatrix' },
      { name: 'Detailed Solution Walkthroughs', description: 'Multi-step explanations and alternative solving methods', targetComponent: 'SolutionViewer' },
      { name: 'Custom Worksheet Builder', description: 'Export problem sets for offline homework or printing', targetComponent: 'WorksheetExporter' },
    ],
    technicalReadiness: {
      stateManagement: 'Ready for QuestionBankQueryContext',
      componentSlot: '/src/views/QuestionBankView.tsx',
      responsiveSupport: 'Filter bar sticky header with infinite card list layout',
    },
  },
  profile: {
    id: 'profile',
    title: 'Student Profile & Settings',
    subtitle: 'Academic preferences, syllabus goals, device setup, and account control',
    category: 'Intelligence & Tools',
    plannedSubModules: [
      { name: 'Academic Bio & Target Exams', description: 'Grade level, board/curriculum selection, and goal target year', targetComponent: 'AcademicBioForm' },
      { name: 'Learning Preferences', description: 'Daily study goals, reminder frequencies, and accessibility', targetComponent: 'LearningPreferences' },
      { name: 'Platform Diagnostics', description: 'Cache status, version details, and offline storage readiness', targetComponent: 'SystemDiagnostics' },
    ],
    technicalReadiness: {
      stateManagement: 'Ready for UserProfileContext',
      componentSlot: '/src/views/ProfileView.tsx',
      responsiveSupport: 'Two-column settings layout collapsing to single column on mobile',
    },
  },
};
