import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  Flame,
  GraduationCap,
  Loader2,
  Sparkles,
} from 'lucide-react';
import { useNavigation } from '../context/NavigationContext';
import { useUserPreferences } from '../context/UserPreferencesContext';
import { useClassesState } from './classes/ClassesStateContext';
import { fetchSubjectsByGrade } from '../data/mockAcademicData';
import { Subject } from '../types/academic';
import { SectionId } from '../types';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { EmptyState } from '../components/ui/EmptyState';
import { NavIcon } from '../components/common/NavIcon';
import {
  CGBSE_CLASS_10_GRADE,
  formatBoardClassLabel,
  getPolynomialsEx1ResumeTarget,
  getRealExercise1Progress,
  hasLiveSubjectContent,
} from '../utils/homeProgress';

const getSubjectThemeClasses = (theme: string): string => {
  switch (theme) {
    case 'emerald':
      return 'bg-emerald-50 border-emerald-100 text-emerald-600';
    case 'indigo':
      return 'bg-indigo-50 border-indigo-100 text-indigo-600';
    case 'amber':
      return 'bg-amber-50 border-amber-100 text-amber-600';
    case 'rose':
      return 'bg-rose-50 border-rose-100 text-rose-600';
    case 'purple':
      return 'bg-purple-50 border-purple-100 text-purple-600';
    case 'slate':
      return 'bg-slate-100 border-slate-200 text-slate-600';
    case 'blue':
    default:
      return 'bg-blue-50 border-blue-100 text-blue-600';
  }
};

export const HomeView: React.FC = () => {
  const { setActiveSection } = useNavigation();
  const { board, setBoard, myClass, setMyClass } = useUserPreferences();
  const {
    setSelectedGrade,
    setSelectedSubject,
    setSelectedChapter,
    setSelectedTopic,
    resetToGrade,
  } = useClassesState();

  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [loadingSubjects, setLoadingSubjects] = useState(false);
  const [subjectsError, setSubjectsError] = useState<string | null>(null);
  const [retryTick, setRetryTick] = useState(0);

  const exerciseProgress = useMemo(
    () => getRealExercise1Progress(board, myClass),
    [board, myClass]
  );

  const isHigherSecondary = myClass?.group === 'higher-secondary';

  useEffect(() => {
    if (!myClass || !myClass.id.startsWith(`${board}-`) || isHigherSecondary) {
      setSubjects([]);
      setLoadingSubjects(false);
      setSubjectsError(null);
      return;
    }

    let active = true;
    const loadSubjects = async () => {
      setLoadingSubjects(true);
      setSubjectsError(null);
      try {
        const data = await fetchSubjectsByGrade(myClass.id, board);
        if (active) {
          setSubjects(data);
        }
      } catch (err) {
        console.error('Failed to load subjects on Home', err);
        if (active) {
          setSubjectsError(`Unable to load subjects for ${myClass.name}. Please try again.`);
        }
      } finally {
        if (active) {
          setLoadingSubjects(false);
        }
      }
    };

    loadSubjects();
    return () => {
      active = false;
    };
  }, [board, myClass, isHigherSecondary, retryTick]);

  const handleOpenMyClass = () => {
    if (!myClass) {
      setSelectedGrade(null);
      setActiveSection('classes');
      return;
    }
    resetToGrade();
    setSelectedGrade(myClass);
    setActiveSection('classes');
  };

  const handleContinueLearning = () => {
    if (exerciseProgress?.hasStarted) {
      const target = getPolynomialsEx1ResumeTarget();
      if (target) {
        setSelectedGrade(target.grade);
        setSelectedSubject(target.subject);
        setSelectedChapter(target.chapter);
        setSelectedTopic(target.topic);
        setActiveSection('classes');
        return;
      }
    }
    handleOpenMyClass();
  };

  const handleOpenSubject = (subject: Subject) => {
    if (!myClass) return;
    setSelectedGrade(myClass);
    setSelectedSubject(subject);
    setActiveSection('classes');
  };

  const handleStartWithClass10 = () => {
    if (board !== 'cgbse') {
      setBoard('cgbse');
      return;
    }
    setMyClass(CGBSE_CLASS_10_GRADE);
  };

  const studyTools: Array<{
    id: SectionId;
    title: string;
    description: string;
    icon: React.ReactNode;
    comingSoon?: boolean;
  }> = [
    {
      id: 'classes',
      title: 'Classes & Curriculum',
      description: 'Browse classes, subjects, chapters, and worked exercises.',
      icon: <GraduationCap className="w-5 h-5 text-blue-600" />,
    },
    {
      id: 'nieve-ai',
      title: 'NIEVE AI',
      description: 'Step-by-step doubt help and concept explanations.',
      icon: <Sparkles className="w-5 h-5 text-sky-600" />,
      comingSoon: true,
    },
    {
      id: 'practice',
      title: 'Practice',
      description: 'Chapter-wise drills and revision question sets.',
      icon: <Flame className="w-5 h-5 text-amber-600" />,
      comingSoon: true,
    },
    {
      id: 'tests',
      title: 'Tests',
      description: 'Timed unit quizzes and board exam mock tests.',
      icon: <Award className="w-5 h-5 text-emerald-600" />,
      comingSoon: true,
    },
  ];

  const boardClassLabel = formatBoardClassLabel(board, myClass);
  const progressPercent =
    exerciseProgress && exerciseProgress.totalQuestions > 0
      ? Math.round((exerciseProgress.solvedCount / exerciseProgress.totalQuestions) * 100)
      : 0;

  return (
    <div className="w-full min-w-0 space-y-8 pb-8">
      {/* Hero / Continue Learning Card */}
      <Card
        padding="lg"
        className="border-slate-200 bg-white shadow-2xs"
      >
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 min-w-0">
          <div className="space-y-3 max-w-2xl min-w-0">
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-blue-700">
              <span className="inline-flex items-center gap-1.5">
                <GraduationCap className="w-4 h-4 text-blue-600 shrink-0" />
                <span>{boardClassLabel}</span>
              </span>
              {board === 'cgbse' && myClass?.id === 'cgbse-g10' && (
                <>
                  <span className="text-slate-300" aria-hidden="true">·</span>
                  <span className="text-slate-600 font-medium">English Medium</span>
                </>
              )}
            </div>

            <div className="space-y-1.5">
              <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight text-balance">
                {myClass
                  ? `Ready for ${myClass.name} study?`
                  : board === 'cgbse'
                  ? 'Welcome to NIEVE Learnings'
                  : 'CBSE Curriculum Workspace'}
              </h1>
              <p className="text-sm text-slate-600 leading-relaxed">
                {myClass
                  ? exerciseProgress?.hasStarted
                    ? 'Pick up right where you left off in Mathematics, or jump straight into any subject below.'
                    : `Jump directly into your ${myClass.name} subjects and chapter exercises in two taps.`
                  : board === 'cgbse'
                  ? 'Select your class once to keep your subjects and chapter exercises right on your Home screen.'
                  : 'Choose a CBSE class to explore upcoming subjects, or switch to CGBSE for available Class 10 content.'}
              </p>
            </div>

            {/* Real persisted progress from localStorage ONLY (shown only when actually started) */}
            {exerciseProgress?.hasStarted && (
              <div className="pt-1">
                <div className="rounded-xl bg-slate-50 border border-slate-200/90 p-3.5 max-w-lg space-y-2">
                  <div className="flex items-center justify-between gap-3 text-xs">
                    <div className="flex items-center gap-1.5 font-semibold text-slate-800 min-w-0">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                      <span className="truncate">
                        {exerciseProgress.subjectName} · {exerciseProgress.chapterName} · {exerciseProgress.exerciseTitle}
                      </span>
                    </div>
                    <span className="font-semibold text-slate-900 tabular-nums shrink-0">
                      {exerciseProgress.solvedCount}/{exerciseProgress.totalQuestions} solved
                    </span>
                  </div>
                  <div className="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-emerald-600 rounded-full transition-all duration-300"
                      style={{ width: `${progressPercent}%` }}
                    />
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="flex flex-col sm:flex-row lg:flex-col items-stretch sm:items-center lg:items-end gap-2.5 w-full lg:w-auto lg:shrink-0 min-w-0">
            {myClass ? (
              <>
                <Button
                  variant="primary"
                  size="lg"
                  rightIcon={<ArrowRight className="w-4 h-4" />}
                  onClick={handleContinueLearning}
                  className="whitespace-nowrap shadow-sm"
                >
                  Continue Learning
                </Button>
                <button
                  onClick={() => {
                    setSelectedGrade(null);
                    setActiveSection('classes');
                  }}
                  className="text-xs font-semibold text-slate-600 hover:text-blue-600 transition-colors py-1 px-2"
                >
                  Change Class
                </button>
              </>
            ) : board === 'cgbse' ? (
              <>
                <Button
                  variant="primary"
                  size="lg"
                  rightIcon={<ArrowRight className="w-4 h-4" />}
                  onClick={handleStartWithClass10}
                  className="whitespace-nowrap shadow-sm"
                >
                  Start with Class 10
                </Button>
                <Button
                  variant="outline"
                  size="md"
                  onClick={() => {
                    setSelectedGrade(null);
                    setActiveSection('classes');
                  }}
                  className="whitespace-nowrap"
                >
                  Choose Another Class
                </Button>
              </>
            ) : (
              <>
                <Button
                  variant="primary"
                  size="lg"
                  rightIcon={<ArrowRight className="w-4 h-4" />}
                  onClick={() => {
                    setSelectedGrade(null);
                    setActiveSection('classes');
                  }}
                  className="whitespace-nowrap shadow-sm"
                >
                  Choose CBSE Class
                </Button>
                <Button
                  variant="outline"
                  size="md"
                  onClick={() => setBoard('cgbse')}
                  className="whitespace-nowrap"
                >
                  Switch to CGBSE
                </Button>
              </>
            )}
          </div>
        </div>
      </Card>

      {/* Quick Access — My Class Subjects */}
      <section className="space-y-4">
        <div className="flex items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold text-slate-900 tracking-tight">
              {myClass ? `${myClass.name} Subjects` : 'My Class Subjects'}
            </h2>
            <p className="text-xs text-slate-600 mt-0.5">
              {myClass
                ? `Tap any subject to open its chapters directly under ${board.toUpperCase()}.`
                : 'Set your class to pin its subjects here for instant access.'}
            </p>
          </div>
          {myClass && (
            <button
              onClick={handleOpenMyClass}
              className="text-xs font-semibold text-blue-600 hover:text-blue-700 inline-flex items-center gap-1 whitespace-nowrap shrink-0"
            >
              <span>All Subjects</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {!myClass ? (
          <Card padding="lg" className="border-dashed border-slate-300 bg-white">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-start sm:items-center gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center text-blue-600 shrink-0">
                  <BookOpen className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-slate-900">
                    {board === 'cbse'
                      ? 'No CBSE class selected yet'
                      : 'Choose your class to see your subjects'}
                  </h3>
                  <p className="text-xs text-slate-600 mt-0.5">
                    {board === 'cbse'
                      ? 'CBSE classes are isolated from CGBSE. Pick a CBSE class or switch back to CGBSE.'
                      : 'Pin Class 10 or pick any class from 1 to 12 in Classes.'}
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-2 shrink-0">
                {board === 'cgbse' ? (
                  <Button variant="primary" size="sm" onClick={handleStartWithClass10}>
                    Set Class 10
                  </Button>
                ) : (
                  <Button variant="primary" size="sm" onClick={() => setBoard('cgbse')}>
                    Switch to CGBSE
                  </Button>
                )}
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    setSelectedGrade(null);
                    setActiveSection('classes');
                  }}
                >
                  Browse Classes
                </Button>
              </div>
            </div>
          </Card>
        ) : isHigherSecondary ? (
          <EmptyState
            title={`Choose your ${myClass.name} stream`}
            description="Higher secondary subjects are organized by Science, Commerce, and Humanities streams."
            icon={<GraduationCap className="w-6 h-6" />}
            actionLabel="Select Stream"
            onAction={handleOpenMyClass}
          />
        ) : loadingSubjects ? (
          <div className="flex justify-center items-center py-12 bg-white rounded-xl border border-slate-200">
            <Loader2 className="w-6 h-6 animate-spin text-blue-600" />
          </div>
        ) : subjectsError ? (
          <EmptyState
            title="Could not load subjects"
            description={subjectsError}
            icon={<AlertCircle className="w-6 h-6 text-rose-600" />}
            actionLabel="Try Again"
            onAction={() => setRetryTick((t) => t + 1)}
          />
        ) : subjects.length === 0 ? (
          <Card padding="lg" className="border-dashed border-slate-300 bg-white">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-start sm:items-center gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-600 shrink-0">
                  <BookOpen className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-slate-900">
                    No subjects available yet for {board.toUpperCase()} {myClass.name}
                  </h3>
                  <p className="text-xs text-slate-600 mt-0.5">
                    {board === 'cbse'
                      ? 'CBSE curriculum is being added separately. Switch to CGBSE to study Class 10 subjects now.'
                      : 'We are adding curriculum content for this class. You can browse other classes anytime.'}
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-2 shrink-0">
                {board === 'cbse' && (
                  <Button variant="primary" size="sm" onClick={() => setBoard('cgbse')}>
                    Switch to CGBSE
                  </Button>
                )}
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    setSelectedGrade(null);
                    setActiveSection('classes');
                  }}
                >
                  Browse Classes
                </Button>
              </div>
            </div>
          </Card>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 min-w-0">
            {subjects.map((subject) => {
              const isLive = hasLiveSubjectContent(subject.id, board);
              return (
                <Card
                  key={subject.id}
                  variant="interactive"
                  padding="md"
                  onClick={() => handleOpenSubject(subject)}
                  className="w-full min-w-0 box-border flex flex-col justify-between h-full group"
                >
                  <div className="min-w-0">
                    <div className="flex items-start justify-between gap-2 mb-3">
                      <div
                        className={`w-10 h-10 rounded-xl border flex items-center justify-center shrink-0 ${getSubjectThemeClasses(
                          subject.colorTheme
                        )}`}
                      >
                        <NavIcon name={subject.iconName} className="w-5 h-5" />
                      </div>
                      <div className="flex items-center gap-1.5 text-xs text-slate-600">
                        {isLive && (
                          <Badge variant="success" size="sm">
                            Ready
                          </Badge>
                        )}
                        <span className="font-medium text-slate-600 tabular-nums whitespace-nowrap">
                          {subject.totalChapters} Chapters
                        </span>
                      </div>
                    </div>

                    <h3 className="text-base font-bold text-slate-900 tracking-tight group-hover:text-blue-700 transition-colors">
                      {subject.name}
                    </h3>
                    <p className="text-xs text-slate-600 mt-1 leading-relaxed line-clamp-2">
                      {subject.description}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-blue-600 group-hover:text-blue-700">
                    <span>Open Chapters</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                  </div>
                </Card>
              );
            })}
          </div>
        )}
      </section>

      {/* Compact Study Tools Section */}
      <section className="space-y-4">
        <div>
          <h2 className="text-lg font-bold text-slate-900 tracking-tight">Study Tools</h2>
          <p className="text-xs text-slate-600 mt-0.5">
            Core curriculum access today, with AI doubt help, practice drills, and timed tests on the way.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 min-w-0">
          {studyTools.map((tool) => (
            <Card
              key={tool.id}
              variant="interactive"
              padding="md"
              onClick={() => setActiveSection(tool.id)}
              className="w-full min-w-0 box-border flex flex-col justify-between group"
            >
              <div className="min-w-0">
                <div className="flex items-start justify-between gap-2 mb-3">
                  <div className="w-9 h-9 rounded-xl bg-slate-50 border border-slate-200/80 flex items-center justify-center group-hover:bg-blue-50 group-hover:border-blue-200 transition-colors shrink-0">
                    {tool.icon}
                  </div>
                  {tool.comingSoon && (
                    <Badge variant="neutral" size="sm">
                      Coming Soon
                    </Badge>
                  )}
                </div>

                <h3 className="text-sm font-bold text-slate-900 group-hover:text-blue-700 transition-colors tracking-tight">
                  {tool.title}
                </h3>
                <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                  {tool.description}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-blue-600 group-hover:text-blue-700">
                <span>{tool.comingSoon ? 'Preview' : 'Open'}</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
              </div>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
};
