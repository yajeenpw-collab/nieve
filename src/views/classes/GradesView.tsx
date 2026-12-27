import React, { useEffect, useState } from 'react';
import { Grade, GradeGroup } from '../../types/academic';
import { fetchGrades } from '../../data/mockAcademicData';
import { useClassesState } from './ClassesStateContext';
import { useUserPreferences } from '../../context/UserPreferencesContext';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { EmptyState } from '../../components/ui/EmptyState';
import { Button } from '../../components/ui/Button';
import {
  getGradeReadiness,
  getStudentGradeDescription,
} from '../../utils/contentReadiness';
import {
  AlertCircle,
  ArrowRight,
  Blocks,
  CheckCircle2,
  GraduationCap,
  Layers,
  Library,
  Loader2,
  Sparkles,
} from 'lucide-react';

export const GradesView: React.FC = () => {
  const { board, myClass, setMyClass } = useUserPreferences();
  const { setSelectedGrade, resetToGrade } = useClassesState();
  const [grades, setGrades] = useState<Grade[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [retryTick, setRetryTick] = useState(0);

  useEffect(() => {
    let active = true;
    const loadGrades = async () => {
      setLoading(true);
      setError(null);
      try {
        const data = await fetchGrades(board);
        if (active) {
          setGrades(data);
        }
      } catch (err) {
        console.error('Failed to load grades', err);
        if (active) {
          setError('Unable to load classes right now. Please try again.');
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };
    loadGrades();
    return () => {
      active = false;
    };
  }, [board, retryTick]);

  if (loading) {
    return (
      <div className="flex justify-center items-center py-20">
        <Loader2 className="w-8 h-8 animate-spin text-blue-600" />
      </div>
    );
  }

  if (error) {
    return (
      <EmptyState
        title="Could not load classes"
        description={error}
        icon={<AlertCircle className="w-6 h-6 text-rose-600" />}
        actionLabel="Try Again"
        onAction={() => setRetryTick((t) => t + 1)}
      />
    );
  }

  if (grades.length === 0) {
    return (
      <EmptyState
        title="No classes found"
        description="There are currently no classes available. Please check back later."
        icon={<GraduationCap className="w-6 h-6" />}
      />
    );
  }

  const groups: { key: GradeGroup; label: string; desc: string; icon: React.ReactNode }[] = [
    { key: 'primary', label: 'Primary School', desc: 'Classes 1 to 5', icon: <Blocks className="w-5 h-5 text-emerald-600" /> },
    { key: 'middle', label: 'Middle School', desc: 'Classes 6 to 8', icon: <Layers className="w-5 h-5 text-indigo-600" /> },
    { key: 'secondary', label: 'Secondary School', desc: 'Classes 9 & 10', icon: <Library className="w-5 h-5 text-amber-600" /> },
    { key: 'higher-secondary', label: 'Higher Secondary', desc: 'Classes 11 & 12', icon: <GraduationCap className="w-5 h-5 text-blue-600" /> },
  ];

  const myClassReadiness = myClass ? getGradeReadiness(myClass.id, board) : null;

  return (
    <div className="w-full min-w-0 space-y-10">
      {/* My Class Banner */}
      <div>
        {myClass ? (
          <Card
            variant="default"
            padding="md"
            className="bg-linear-to-r from-blue-50/70 to-indigo-50/50 border-blue-200/80 shadow-sm relative overflow-hidden"
          >
            <div className="absolute right-0 top-0 bottom-0 w-1/3 bg-linear-to-l from-blue-100/50 to-transparent pointer-events-none" />

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 relative z-10 min-w-0">
              <div className="flex items-center gap-3.5 sm:gap-4 min-w-0">
                <div className="w-12 h-12 rounded-xl bg-white border border-blue-100 flex items-center justify-center text-blue-600 shadow-sm shrink-0">
                  <GraduationCap className="w-6 h-6" />
                </div>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs">
                    <span className="font-semibold text-blue-600 uppercase tracking-wider">
                      My Class
                    </span>
                    <span className="text-slate-400" aria-hidden="true">·</span>
                    <span className="font-medium text-slate-600">
                      {groups.find((g) => g.key === myClass.group)?.label || 'Academic Class'}
                    </span>
                    {myClassReadiness && (
                      <>
                        <span className="hidden sm:inline text-slate-400" aria-hidden="true">·</span>
                        <span
                          className={`inline-flex items-center gap-1 basis-full sm:basis-auto ${
                            myClassReadiness.hasLiveContent
                              ? 'font-semibold text-emerald-700'
                              : 'font-medium text-slate-600'
                          }`}
                        >
                          {myClassReadiness.hasLiveContent && (
                            <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                          )}
                          <span>
                            {myClassReadiness.hasLiveContent
                              ? `${myClassReadiness.label} (${myClassReadiness.readySubjectCount} subjects live)`
                              : myClassReadiness.label}
                          </span>
                        </span>
                      </>
                    )}
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 tracking-tight leading-tight mt-0.5">
                    {myClass.name}
                  </h3>
                  <p className="text-sm text-slate-600 mt-0.5">
                    {getStudentGradeDescription(myClass.level, myClass.description)}
                  </p>
                </div>
              </div>

              <div className="flex flex-col sm:items-end gap-2 shrink-0">
                <Button
                  variant="primary"
                  size="md"
                  rightIcon={<ArrowRight className="w-4 h-4" />}
                  onClick={() => {
                    resetToGrade();
                    setSelectedGrade(myClass);
                  }}
                  className="w-full sm:w-auto shadow-sm whitespace-nowrap"
                >
                  Continue Learning
                </Button>
                <button
                  type="button"
                  onClick={() => {
                    const el = document.getElementById('all-classes-section');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="text-xs font-medium text-slate-600 hover:text-blue-600 transition-colors w-full sm:w-auto text-center sm:text-right py-0.5"
                >
                  Change Class
                </button>
              </div>
            </div>
          </Card>
        ) : (
          <Card
            variant="default"
            padding="md"
            className="bg-slate-50/80 border-slate-200 border-dashed flex flex-col sm:flex-row items-center justify-between gap-4"
          >
            <div className="flex items-center gap-4 text-center sm:text-left">
              <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center shrink-0 mx-auto sm:mx-0">
                <Sparkles className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <h3 className="text-base font-bold text-slate-900">Choose your class</h3>
                <p className="text-sm text-slate-600">
                  {board === 'cbse'
                    ? 'Browse CBSE classes below or pin your class to save your preference.'
                    : 'Pin your class for quick access, or browse any syllabus below.'}
                </p>
              </div>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                const el = document.getElementById('all-classes-section');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
              className="whitespace-nowrap shrink-0"
            >
              Select Class
            </Button>
          </Card>
        )}
      </div>

      {/* Four School Stage Sections */}
      <div id="all-classes-section" className="space-y-10 scroll-mt-24">
        {groups.map((group) => {
          const groupGrades = grades.filter((g) => g.group === group.key);
          if (groupGrades.length === 0) return null;

          return (
            <section key={group.key} className="space-y-4">
              <div className="flex items-center gap-3 border-b border-slate-200 pb-2.5">
                {group.icon}
                <div className="flex flex-col">
                  <h2 className="text-lg font-bold text-slate-900 tracking-tight">{group.label}</h2>
                  <span className="text-xs text-slate-600">{group.desc}</span>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {groupGrades.map((grade) => {
                  const isActive = myClass?.id === grade.id;
                  const readiness = getGradeReadiness(grade.id, board);
                  const studentDescription = getStudentGradeDescription(
                    grade.level,
                    grade.description
                  );

                  return (
                    <Card
                      key={grade.id}
                      variant="default"
                      padding="md"
                      className={`w-full min-w-0 box-border flex flex-col h-full transition-all duration-200 hover:shadow-md hover:border-blue-300 ${
                        isActive ? 'ring-2 ring-blue-500 border-transparent' : ''
                      }`}
                    >
                      {/* Primary interactive browse area (does NOT overwrite My Class) */}
                      <button
                        type="button"
                        onClick={() => setSelectedGrade(grade)}
                        aria-label={`Browse ${grade.name} curriculum`}
                        className="w-full min-w-0 flex-1 text-left group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded-lg cursor-pointer"
                      >
                        <div className="flex justify-between items-start gap-2 mb-3">
                          <div
                            className={`w-10 h-10 rounded-xl flex items-center justify-center transition-colors shrink-0 ${
                              isActive
                                ? 'bg-blue-600 text-white shadow-sm'
                                : 'bg-slate-50 border border-slate-200 text-slate-700 group-hover:bg-blue-50 group-hover:text-blue-600 group-hover:border-blue-200'
                            }`}
                          >
                            <GraduationCap className="w-5 h-5" />
                          </div>

                          {isActive ? (
                            <Badge variant="brand" size="sm">
                              My Class
                            </Badge>
                          ) : readiness.status === 'ready' ? (
                            <Badge variant="success" size="sm">
                              {readiness.label}
                            </Badge>
                          ) : readiness.status === 'syllabus-listed' ? (
                            <Badge variant="neutral" size="sm">
                              {readiness.label}
                            </Badge>
                          ) : (
                            <Badge variant="outline" size="sm">
                              {readiness.label}
                            </Badge>
                          )}
                        </div>

                        <h3 className="text-base font-bold text-slate-900 tracking-tight group-hover:text-blue-700 transition-colors">
                          {grade.name}
                        </h3>

                        {isActive && readiness.hasLiveContent && (
                          <div className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-emerald-700">
                            <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                            <span>{readiness.label}</span>
                          </div>
                        )}

                        <p className="text-xs text-slate-600 mt-1.5 leading-relaxed line-clamp-2">
                          {studentDescription}
                        </p>
                      </button>

                      {/* Distinct Footer Actions: Browse vs. Set as My Class */}
                      <div className="mt-4 pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-x-2 gap-y-1.5 min-w-0">
                        {isActive ? (
                          <button
                            type="button"
                            onClick={() => setSelectedGrade(grade)}
                            className="inline-flex items-center justify-center w-full py-1.5 rounded-lg text-xs font-semibold text-blue-600 hover:text-blue-700 hover:bg-blue-50/70 transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                          >
                            <span>View Curriculum</span>
                            <ArrowRight className="w-3.5 h-3.5 ml-1" />
                          </button>
                        ) : (
                          <>
                            <button
                              type="button"
                              onClick={() => setSelectedGrade(grade)}
                              className="inline-flex items-center gap-1 py-1.5 text-xs font-semibold text-blue-600 hover:text-blue-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded"
                            >
                              <span>Browse</span>
                              <ArrowRight className="w-3.5 h-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => setMyClass(grade)}
                              aria-label={`Set ${grade.name} as My Class`}
                              className="px-2 sm:px-2.5 py-1.5 rounded-lg text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-blue-50 hover:text-blue-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                            >
                              Set as My Class
                            </button>
                          </>
                        )}
                      </div>
                    </Card>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
};
