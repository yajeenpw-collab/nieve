import React, { useEffect, useState } from 'react';
import { Subject, Stream } from '../../types/academic';
import { fetchSubjectsByGrade } from '../../data/mockAcademicData';
import { useClassesState } from './ClassesStateContext';
import { useUserPreferences } from '../../context/UserPreferencesContext';
import { Badge } from '../../components/ui/Badge';
import { EmptyState } from '../../components/ui/EmptyState';
import { NavIcon } from '../../components/common/NavIcon';
import { getSubjectReadiness } from '../../utils/contentReadiness';
import {
  AlertCircle,
  ArrowRight,
  BookOpen,
  Briefcase,
  FlaskConical,
  Loader2,
  Palette,
} from 'lucide-react';

export const SubjectsView: React.FC = () => {
  const { board } = useUserPreferences();
  const { selectedGrade, selectedStream, setSelectedStream, setSelectedSubject } = useClassesState();
  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [retryTick, setRetryTick] = useState(0);

  useEffect(() => {
    if (!selectedGrade) return;
    if (selectedGrade.group === 'higher-secondary' && !selectedStream) {
      setLoading(false);
      setError(null);
      return;
    }

    let active = true;
    const loadSubjects = async () => {
      setLoading(true);
      setError(null);
      try {
        const data = await fetchSubjectsByGrade(selectedGrade.id, board, selectedStream || undefined);
        if (active) {
          setSubjects(data);
        }
      } catch (err) {
        console.error('Failed to load subjects', err);
        if (active) {
          setError(`Unable to load subjects for ${selectedGrade.name}. Please try again.`);
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };
    loadSubjects();
    return () => {
      active = false;
    };
  }, [selectedGrade, selectedStream, board, retryTick]);

  if (!selectedGrade) return null;

  // Stream selection for Classes 11 & 12
  if (selectedGrade.group === 'higher-secondary' && !selectedStream) {
    const streams: { id: Stream; name: string; desc: string; icon: React.ReactNode; color: string }[] = [
      { id: 'science', name: 'Science Stream', desc: 'Physics, Chemistry, Mathematics, Biology.', icon: <FlaskConical className="w-6 h-6" />, color: 'text-blue-600 bg-blue-50 border-blue-100' },
      { id: 'commerce', name: 'Commerce Stream', desc: 'Accountancy, Business Studies, Economics.', icon: <Briefcase className="w-6 h-6" />, color: 'text-amber-600 bg-amber-50 border-amber-100' },
      { id: 'humanities', name: 'Humanities (Arts)', desc: 'History, Geography, Political Science, Sociology.', icon: <Palette className="w-6 h-6" />, color: 'text-rose-600 bg-rose-50 border-rose-100' },
    ];

    return (
      <div className="w-full min-w-0 space-y-6">
        <div className="flex flex-col gap-1">
          <h2 className="text-lg font-bold text-slate-900 tracking-tight">Select your Stream</h2>
          <p className="text-sm text-slate-600">
            Choose an academic stream to view the corresponding curriculum for {selectedGrade.name}.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 min-w-0">
          {streams.map((stream) => (
            <button
              key={stream.id}
              type="button"
              onClick={() => setSelectedStream(stream.id)}
              className="w-full min-w-0 box-border bg-white border border-slate-200/90 rounded-xl shadow-2xs hover:shadow-md hover:border-blue-300 transition-all duration-200 cursor-pointer p-4 sm:p-6 lg:p-8 flex flex-col items-center text-center group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
            >
              <div className={`w-14 h-14 rounded-2xl border flex items-center justify-center mb-4 transition-transform group-hover:scale-105 ${stream.color}`}>
                {stream.icon}
              </div>
              <h3 className="text-base font-bold text-slate-900 mb-1">{stream.name}</h3>
              <p className="text-xs text-slate-600 line-clamp-2">{stream.desc}</p>
              <div className="mt-4 w-full pt-4 border-t border-slate-100 flex items-center justify-center text-xs font-semibold text-slate-600 group-hover:text-blue-600">
                Continue <ArrowRight className="w-3.5 h-3.5 ml-1 group-hover:translate-x-0.5 transition-transform" />
              </div>
            </button>
          ))}
        </div>
      </div>
    );
  }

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
        title="Could not load subjects"
        description={error}
        icon={<AlertCircle className="w-6 h-6 text-rose-600" />}
        actionLabel="Try Again"
        onAction={() => setRetryTick((t) => t + 1)}
      />
    );
  }

  if (subjects.length === 0) {
    return (
      <EmptyState
        title={`No subjects found for ${selectedGrade.name}`}
        description={
          board === 'cbse'
            ? 'CBSE curriculum is being added separately. Switch to CGBSE to explore available classes and Class 10 content.'
            : 'We are currently adding content for this class. Please check back later.'
        }
        icon={<BookOpen className="w-6 h-6" />}
      />
    );
  }

  const getThemeClasses = (theme: string) => {
    switch (theme) {
      case 'emerald': return 'bg-emerald-50 border-emerald-100 text-emerald-600';
      case 'indigo': return 'bg-indigo-50 border-indigo-100 text-indigo-600';
      case 'amber': return 'bg-amber-50 border-amber-100 text-amber-600';
      case 'rose': return 'bg-rose-50 border-rose-100 text-rose-600';
      case 'purple': return 'bg-purple-50 border-purple-100 text-purple-600';
      case 'slate': return 'bg-slate-50 border-slate-200 text-slate-600';
      case 'blue':
      default:
        return 'bg-blue-50 border-blue-100 text-blue-600';
    }
  };

  const readySubjectsCount = subjects.filter(
    (s) => getSubjectReadiness(s.id, board, s.totalChapters).isReady
  ).length;

  return (
    <div className="w-full min-w-0 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600 min-w-0">
        <span className="tabular-nums">
          {readySubjectsCount > 0 ? (
            <>
              <strong className="font-semibold text-emerald-700">{readySubjectsCount}</strong> of{' '}
              {subjects.length} subjects have ready chapters · All subject syllabi open for browsing
            </>
          ) : (
            <>
              {subjects.length} syllabus subjects listed · Study chapters releasing progressively
            </>
          )}
        </span>
      </div>

      {/* Preserves textbook subject order and clean responsive grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 min-w-0">
        {subjects.map((subject) => {
          const readiness = getSubjectReadiness(subject.id, board, subject.totalChapters);

          return (
            <button
              key={subject.id}
              type="button"
              onClick={() => setSelectedSubject(subject)}
              className={`w-full min-w-0 box-border bg-white rounded-xl shadow-2xs hover:shadow-md transition-all duration-200 cursor-pointer p-4 sm:p-6 flex flex-col justify-between h-full text-left group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 border ${
                readiness.isReady
                  ? 'border-slate-200 hover:border-blue-300'
                  : 'border-slate-200/80 hover:border-slate-300'
              }`}
            >
              <div className="w-full min-w-0">
                <div className="flex items-start justify-between gap-2 mb-3">
                  <div
                    className={`w-10 h-10 rounded-xl border flex items-center justify-center transition-colors shrink-0 ${getThemeClasses(
                      subject.colorTheme
                    )}`}
                  >
                    <NavIcon name={subject.iconName} className="w-5 h-5" />
                  </div>

                  <div className="flex flex-wrap items-center justify-end gap-1.5">
                    {readiness.isReady ? (
                      <Badge variant="success" size="sm">
                        {readiness.label}
                      </Badge>
                    ) : (
                      <Badge variant="neutral" size="sm">
                        {readiness.label}
                      </Badge>
                    )}
                    <span className="text-xs font-medium text-slate-600 tabular-nums whitespace-nowrap">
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

              <div
                className={`w-full mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-semibold transition-colors ${
                  readiness.isReady
                    ? 'text-blue-600 group-hover:text-blue-700'
                    : 'text-slate-600 group-hover:text-blue-600'
                }`}
              >
                <span>{readiness.isReady ? 'Start Studying' : 'Browse Syllabus'}</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
