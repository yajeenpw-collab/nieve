import React from 'react';
import { ArrowRight, BookOpen, GraduationCap, Calculator, Library, Sparkles, Flame, Award, Database, User } from 'lucide-react';
import { useNavigation } from '../context/NavigationContext';
import { SECTION_ARCHITECTURES, NAVIGATION_ITEMS } from '../config/navigation';
import { SectionHeader } from '../components/ui/SectionHeader';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { SectionId } from '../types';

export const HomeView: React.FC = () => {
  const { setActiveSection } = useNavigation();
  const architecture = SECTION_ARCHITECTURES['home'];

  const coreModules: Array<{
    id: SectionId;
    title: string;
    description: string;
    icon: React.ReactNode;
    badge?: string;
    badgeVariant?: 'brand' | 'info' | 'success' | 'warning' | 'neutral';
  }> = [
    {
      id: 'study',
      title: 'Study Planner & Roadmaps',
      description: 'Structured academic schedules, syllabus breakdowns, and daily milestone tracking.',
      icon: <BookOpen className="w-5 h-5 text-blue-600" />,
    },
    {
      id: 'classes',
      title: 'Classes & Sessions',
      description: 'Lecture schedules, interactive sessions, and subject cohort management.',
      icon: <GraduationCap className="w-5 h-5 text-indigo-600" />,
    },
    {
      id: 'mathematics',
      title: 'Mathematics Hub',
      description: 'Comprehensive math curriculum, formulas, theorem guides, and drills.',
      icon: <Calculator className="w-5 h-5 text-blue-600" />,
      badge: 'Core Focus',
      badgeVariant: 'brand',
    },
    {
      id: 'textbook-learning',
      title: 'Textbook Learning',
      description: 'Standardized digital books, annotated reading, and key summary guides.',
      icon: <Library className="w-5 h-5 text-slate-600" />,
    },
    {
      id: 'nieve-ai',
      title: 'NIEVE AI Companion',
      description: 'Personalized AI assistant and intelligent learning companion placeholder.',
      icon: <Sparkles className="w-5 h-5 text-sky-600" />,
      badge: 'AI Shell',
      badgeVariant: 'info',
    },
    {
      id: 'practice',
      title: 'Practice Drills',
      description: 'Adaptive questions, concept reinforcement, and flashcard modules.',
      icon: <Flame className="w-5 h-5 text-amber-600" />,
    },
    {
      id: 'tests',
      title: 'Tests & Mock Exams',
      description: 'Timed assessment simulators, unit tests, and performance diagnostics.',
      icon: <Award className="w-5 h-5 text-emerald-600" />,
    },
    {
      id: 'question-bank',
      title: 'Question Bank',
      description: 'Curated repository of past exam papers, solutions, and question filtering.',
      icon: <Database className="w-5 h-5 text-purple-600" />,
    },
  ];

  return (
    <div className="space-y-8">
      {/* Section Header */}
      <SectionHeader
        title="NIEVE Learnings Foundation"
        description="Scalable educational platform foundation. Navigate between modular sections or inspect the prepared component architecture."
        category="Central Launchpad"
        badge="Ready for Extension"
        badgeVariant="brand"
      />

      {/* Platform Architecture Status Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card variant="subtle" padding="sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-600">Registered Modules</span>
            <Badge variant="brand" size="sm">
              {NAVIGATION_ITEMS.length} Sections
            </Badge>
          </div>
          <p className="text-xl font-extrabold text-slate-900 mt-2 tracking-tight">
            10 Fully Decoupled
          </p>
          <p className="text-[11px] text-slate-600 mt-1">
            Zero coupling between layout and feature views
          </p>
        </Card>

        <Card variant="subtle" padding="sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-600">Design System</span>
            <Badge variant="success" size="sm">
              Standardized
            </Badge>
          </div>
          <p className="text-xl font-extrabold text-slate-900 mt-2 tracking-tight">
            Unified Tokens
          </p>
          <p className="text-[11px] text-slate-600 mt-1">
            Subtle blue brand preference & responsive grids
          </p>
        </Card>

        <Card variant="subtle" padding="sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-600">Extension Pacing</span>
            <Badge variant="info" size="sm">
              Clean Slate
            </Badge>
          </div>
          <p className="text-xl font-extrabold text-slate-900 mt-2 tracking-tight">
            Production Foundation
          </p>
          <p className="text-[11px] text-slate-600 mt-1">
            No mock data clutter or unrequested APIs
          </p>
        </Card>
      </div>

      {/* Section Jump Grid */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-base sm:text-lg font-bold text-slate-900 tracking-tight">
            Educational Modules & Section Blueprints
          </h2>
          <span className="text-xs text-slate-600">Select any section to inspect</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {coreModules.map((mod) => (
            <Card
              key={mod.id}
              variant="interactive"
              padding="md"
              onClick={() => setActiveSection(mod.id)}
              className="flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-start justify-between gap-2 mb-3">
                  <div className="w-10 h-10 rounded-xl bg-slate-50 border border-slate-200/80 flex items-center justify-center group-hover:bg-blue-50 group-hover:border-blue-200 transition-colors">
                    {mod.icon}
                  </div>
                  {mod.badge && (
                    <Badge variant={mod.badgeVariant || 'neutral'} size="sm">
                      {mod.badge}
                    </Badge>
                  )}
                </div>

                <h3 className="text-sm font-bold text-slate-900 group-hover:text-blue-600 transition-colors tracking-tight">
                  {mod.title}
                </h3>
                <p className="text-xs text-slate-600 mt-1.5 leading-relaxed line-clamp-2">
                  {mod.description}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-blue-600 group-hover:text-blue-700">
                <span>View Blueprint</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};
