import React, { useEffect, useState } from 'react';
import { Chapter } from '../../types/academic';
import { fetchChaptersBySubject } from '../../data/mockAcademicData';
import { useClassesState } from './ClassesStateContext';
import { useUserPreferences } from '../../context/UserPreferencesContext';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { EmptyState } from '../../components/ui/EmptyState';
import { Loader2, Layers, ArrowRight, AlertCircle } from 'lucide-react';

export const ChaptersView: React.FC = () => {
  const { board } = useUserPreferences();
  const { selectedSubject, setSelectedChapter } = useClassesState();
  const [chapters, setChapters] = useState<Chapter[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [retryTick, setRetryTick] = useState(0);

  useEffect(() => {
    if (!selectedSubject) return;

    let active = true;
    const loadChapters = async () => {
      setLoading(true);
      setError(null);
      try {
        const data = await fetchChaptersBySubject(
          selectedSubject.id,
          selectedSubject.name,
          board,
          selectedSubject.totalChapters
        );
        if (active) {
          setChapters(data.sort((a, b) => a.order - b.order));
        }
      } catch (err) {
        console.error('Failed to load chapters', err);
        if (active) {
          setError(`Unable to load chapters for ${selectedSubject.name}. Please try again.`);
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };
    loadChapters();
    return () => {
      active = false;
    };
  }, [selectedSubject, board, retryTick]);

  if (!selectedSubject) return null;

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
        title="Could not load chapters"
        description={error}
        icon={<AlertCircle className="w-6 h-6 text-rose-600" />}
        actionLabel="Try Again"
        onAction={() => setRetryTick((t) => t + 1)}
      />
    );
  }

  if (chapters.length === 0) {
    return (
      <EmptyState
        title={`No chapters found in ${selectedSubject.name}`}
        description="We are currently adding content for this subject. Please check back later."
        icon={<Layers className="w-6 h-6" />}
      />
    );
  }

  return (
    <div className="space-y-3">
      {chapters.map((chapter) => (
        <Card
          key={chapter.id}
          variant="interactive"
          padding="md"
          onClick={() => setSelectedChapter(chapter)}
          className="group flex flex-col sm:flex-row sm:items-center justify-between gap-4"
        >
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-center text-slate-500 font-mono text-sm font-bold shrink-0">
              {chapter.order.toString().padStart(2, '0')}
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900 group-hover:text-blue-600 transition-colors tracking-tight">
                {chapter.name}
              </h3>
              <p className="text-xs text-slate-600 mt-1 line-clamp-1">{chapter.description}</p>
            </div>
          </div>
          <div className="flex items-center gap-3 shrink-0 self-start sm:self-auto pl-14 sm:pl-0">
            <Badge variant={chapter.id === 'cgbse-g10-math-c1' ? 'brand' : 'neutral'} size="sm">
              {chapter.id === 'cgbse-g10-math-c1'
                ? '4 Exercises'
                : chapter.totalTopics > 0
                ? `${chapter.totalTopics} Topics`
                : 'Coming Soon'}
            </Badge>
            <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-blue-600 transition-colors hidden sm:block" />
          </div>
        </Card>
      ))}
    </div>
  );
};
