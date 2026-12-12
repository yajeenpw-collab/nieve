import React, { useEffect, useState } from 'react';
import { Grade, GradeGroup } from '../../types/academic';
import { fetchGrades } from '../../data/mockAcademicData';
import { useClassesState } from './ClassesStateContext';
import { useUserPreferences } from '../../context/UserPreferencesContext';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { EmptyState } from '../../components/ui/EmptyState';
import { Loader2, GraduationCap, ArrowRight, Library, Blocks, Layers, Sparkles, AlertCircle } from 'lucide-react';
import { Button } from '../../components/ui/Button';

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

  return (
    <div className="space-y-10">
      {/* My Class Section */}
      <div className="mb-10">
        {myClass ? (
          <Card
            variant="default"
            padding="md"
            className="bg-gradient-to-r from-blue-50/50 to-indigo-50/50 border-blue-100 shadow-sm relative overflow-hidden"
          >
            {/* Subtle background accent */}
            <div className="absolute right-0 top-0 bottom-0 w-1/3 bg-gradient-to-l from-blue-100/50 to-transparent pointer-events-none" />

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 relative z-10">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-white border border-blue-100 flex items-center justify-center text-blue-600 shadow-sm shrink-0">
                  <GraduationCap className="w-6 h-6" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-semibold text-blue-600 uppercase tracking-wider">My Class</span>
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 tracking-tight leading-tight mt-0.5">
                    {myClass.name}
                  </h3>
                  <p className="text-sm text-slate-600">
                    {groups.find(g => g.key === myClass.group)?.label || 'Academic Class'}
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
                  className="w-full sm:w-auto shadow-sm"
                >
                  Continue Learning
                </Button>
                <button
                  onClick={() => {
                    const el = document.getElementById('all-classes-section');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="text-xs font-medium text-slate-500 hover:text-blue-600 transition-colors w-full sm:w-auto text-center sm:text-right"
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
                <p className="text-sm text-slate-600">Personalize your learning experience.</p>
              </div>
            </div>
            <Button 
              variant="outline" 
              size="sm"
              onClick={() => {
                const el = document.getElementById('all-classes-section');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              Select Class
            </Button>
          </Card>
        )}
      </div>

      <div id="all-classes-section" className="space-y-10 scroll-mt-24">
        {groups.map((group) => {
          const groupGrades = grades.filter(g => g.group === group.key);
          if (groupGrades.length === 0) return null;

          return (
            <div key={group.key} className="space-y-4">
              <div className="flex items-center gap-3 border-b border-slate-200 pb-2">
                {group.icon}
                <div className="flex flex-col">
                  <h2 className="text-lg font-bold text-slate-900 tracking-tight">{group.label}</h2>
                  <span className="text-xs text-slate-600">{group.desc}</span>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {groupGrades.map((grade) => {
                  const isActive = myClass?.id === grade.id;
                  return (
                    <Card
                      key={grade.id}
                      variant="interactive"
                      padding="md"
                      onClick={() => {
                        setSelectedGrade(grade);
                      }}
                      className={`flex flex-col h-full group ${isActive ? 'ring-2 ring-blue-500 border-transparent' : ''}`}
                    >
                      <div className="flex-1">
                        <div className="flex justify-between items-start mb-3">
                          <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-colors ${isActive ? 'bg-blue-600 text-white shadow-sm' : 'bg-slate-50 border border-slate-200 text-slate-700 group-hover:bg-blue-50 group-hover:text-blue-600 group-hover:border-blue-200'}`}>
                            <GraduationCap className="w-5 h-5" />
                          </div>
                          {isActive ? (
                            <Badge variant="brand" size="sm">My Class</Badge>
                          ) : (
                            <Badge variant="neutral" size="sm">Level {grade.level}</Badge>
                          )}
                        </div>
                        <h3 className="text-base font-bold text-slate-900 tracking-tight group-hover:text-blue-700 transition-colors">{grade.name}</h3>
                        <p className="text-xs text-slate-600 mt-1 line-clamp-2">{grade.description}</p>
                      </div>
                      
                      <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
                        {!isActive ? (
                          <Button 
                            variant="subtle" 
                            size="sm"
                            className="w-full text-xs font-semibold hover:bg-blue-50 hover:text-blue-700"
                            onClick={(e) => {
                              e.stopPropagation(); // prevent opening curriculum immediately
                              setMyClass(grade);
                              // setSelectedGrade(grade); // The requirement says "After changing the class: update the My Class card immediately, persist the new selection, make the new class the active class"
                              // wait, do we auto navigate? "make the new class the active class". I'll call setSelectedGrade(grade) so it opens it.
                            }}
                          >
                            Set as My Class
                          </Button>
                        ) : (
                          <div className="flex items-center justify-center w-full text-xs font-semibold text-blue-600">
                            View Curriculum <ArrowRight className="w-3.5 h-3.5 ml-1" />
                          </div>
                        )}
                      </div>
                    </Card>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
