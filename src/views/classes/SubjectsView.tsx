import React, { useEffect, useState } from 'react';
import { Subject, Stream } from '../../types/academic';
import { fetchSubjectsByGrade } from '../../data/mockAcademicData';
import { useClassesState } from './ClassesStateContext';
import { useUserPreferences } from '../../context/UserPreferencesContext';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { EmptyState } from '../../components/ui/EmptyState';
import { Loader2, BookOpen, ArrowRight, FlaskConical, Briefcase, Palette, AlertCircle } from 'lucide-react';
import { NavIcon } from '../../components/common/NavIcon';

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

  // Stream selection for 11 & 12
  if (selectedGrade.group === 'higher-secondary' && !selectedStream) {
    const streams: { id: Stream; name: string; desc: string; icon: React.ReactNode; color: string }[] = [
      { id: 'science', name: 'Science Stream', desc: 'Physics, Chemistry, Mathematics, Biology.', icon: <FlaskConical className="w-6 h-6" />, color: 'text-blue-600 bg-blue-50 border-blue-100' },
      { id: 'commerce', name: 'Commerce Stream', desc: 'Accountancy, Business Studies, Economics.', icon: <Briefcase className="w-6 h-6" />, color: 'text-amber-600 bg-amber-50 border-amber-100' },
      { id: 'humanities', name: 'Humanities (Arts)', desc: 'History, Geography, Political Science, Sociology.', icon: <Palette className="w-6 h-6" />, color: 'text-rose-600 bg-rose-50 border-rose-100' },
    ];

    return (
      <div className="space-y-6">
        <div className="flex flex-col gap-1">
          <h2 className="text-lg font-bold text-slate-900 tracking-tight">Select your Stream</h2>
          <p className="text-sm text-slate-600">Choose an academic stream to view the corresponding curriculum for {selectedGrade.name}.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {streams.map(stream => (
            <Card
              key={stream.id}
              variant="interactive"
              padding="lg"
              onClick={() => setSelectedStream(stream.id)}
              className="flex flex-col items-center text-center group"
            >
              <div className={`w-14 h-14 rounded-2xl border flex items-center justify-center mb-4 transition-transform group-hover:scale-110 ${stream.color}`}>
                {stream.icon}
              </div>
              <h3 className="text-base font-bold text-slate-900 mb-1">{stream.name}</h3>
              <p className="text-xs text-slate-600 line-clamp-2">{stream.desc}</p>
              <div className="mt-4 w-full pt-4 border-t border-slate-100 flex items-center justify-center text-xs font-semibold text-slate-600 group-hover:text-blue-600">
                Continue <ArrowRight className="w-3.5 h-3.5 ml-1 group-hover:translate-x-1 transition-transform" />
              </div>
            </Card>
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
        description="We are currently adding content for this class. Please check back later."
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

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {subjects.map((subject) => (
          <Card
            key={subject.id}
            variant="interactive"
            padding="md"
            onClick={() => setSelectedSubject(subject)}
            className="flex flex-col h-full group"
          >
            <div className="flex-1">
              <div className="flex justify-between items-start mb-3">
                <div className={`w-10 h-10 rounded-xl border flex items-center justify-center transition-colors ${getThemeClasses(subject.colorTheme)}`}>
                  <NavIcon name={subject.iconName} className="w-5 h-5" />
                </div>
                <Badge variant="neutral" size="sm">{subject.totalChapters} Chapters</Badge>
              </div>
              <h3 className="text-base font-bold text-slate-900 tracking-tight group-hover:text-blue-700 transition-colors">{subject.name}</h3>
              <p className="text-xs text-slate-600 mt-1 line-clamp-2">{subject.description}</p>
            </div>
            <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-blue-600 group-hover:text-blue-700">
              <span>View Chapters</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};
