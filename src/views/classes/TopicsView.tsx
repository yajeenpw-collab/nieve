import React, { useEffect, useState } from 'react';
import { Topic } from '../../types/academic';
import { fetchTopicsByChapter } from '../../data/mockAcademicData';
import { useClassesState } from './ClassesStateContext';
import { useUserPreferences } from '../../context/UserPreferencesContext';
import { getPolynomialsQuestions } from '../../data/cgbseClass10MathPolynomialsData';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { EmptyState } from '../../components/ui/EmptyState';
import { Loader2, Play, FileText, LayoutTemplate, Clock, ArrowRight, Calculator, AlertCircle } from 'lucide-react';

export const TopicsView: React.FC = () => {
  const { board } = useUserPreferences();
  const { selectedChapter, setSelectedTopic } = useClassesState();
  const [topics, setTopics] = useState<Topic[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [retryTick, setRetryTick] = useState(0);

  const isPolynomials = selectedChapter?.id === 'cgbse-g10-math-c1';

  useEffect(() => {
    if (!selectedChapter) return;

    let active = true;
    const loadTopics = async () => {
      setLoading(true);
      setError(null);
      try {
        const data = await fetchTopicsByChapter(
          selectedChapter.id,
          selectedChapter.name,
          board,
          selectedChapter.totalTopics
        );
        if (active) {
          setTopics(data.sort((a, b) => a.order - b.order));
        }
      } catch (err) {
        console.error('Failed to load topics', err);
        if (active) {
          setError(`Unable to load topics for ${selectedChapter.name}. Please try again.`);
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };
    loadTopics();
    return () => {
      active = false;
    };
  }, [selectedChapter, board, retryTick]);

  if (!selectedChapter) return null;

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
        title="Could not load topics"
        description={error}
        icon={<AlertCircle className="w-6 h-6 text-rose-600" />}
        actionLabel="Try Again"
        onAction={() => setRetryTick((t) => t + 1)}
      />
    );
  }

  if (topics.length === 0) {
    return (
      <EmptyState
        title={`No topics found in ${selectedChapter.name}`}
        description="We are currently adding content for this chapter. Please check back later."
        icon={<LayoutTemplate className="w-6 h-6" />}
      />
    );
  }

  const getTypeIcon = (type: string, isPoly?: boolean) => {
    if (isPoly) return <Calculator className="w-4 h-4 text-blue-600" />;
    switch (type) {
      case 'video': return <Play className="w-4 h-4" />;
      case 'reading': return <FileText className="w-4 h-4" />;
      case 'interactive': return <LayoutTemplate className="w-4 h-4" />;
      default: return <FileText className="w-4 h-4" />;
    }
  };

  const getTypeColor = (type: string, isPoly?: boolean) => {
    if (isPoly) return 'text-blue-600 bg-blue-50 border-blue-100';
    switch (type) {
      case 'video': return 'text-rose-600 bg-rose-50 border-rose-100';
      case 'reading': return 'text-emerald-600 bg-emerald-50 border-emerald-100';
      case 'interactive': return 'text-amber-600 bg-amber-50 border-amber-100';
      default: return 'text-slate-600 bg-slate-50 border-slate-200';
    }
  };

  return (
    <div className="space-y-3">
      {topics.map((topic) => {
        const questionCount = isPolynomials ? getPolynomialsQuestions(topic.id).length : 0;

        return (
          <Card
            key={topic.id}
            variant="interactive"
            padding="md"
            onClick={() => setSelectedTopic(topic)}
            className="group"
          >
            <div className="flex items-start gap-4">
              <div className={`w-9 h-9 rounded-lg border flex items-center justify-center shrink-0 ${getTypeColor(topic.type, isPolynomials)}`}>
                {getTypeIcon(topic.type, isPolynomials)}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-1">
                  <h3 className="text-sm font-bold text-slate-900 group-hover:text-blue-600 transition-colors tracking-tight truncate">
                    {topic.order}. {topic.name}
                  </h3>
                  <div className="flex items-center gap-2 shrink-0">
                    {isPolynomials ? (
                      <Badge variant="brand" size="sm" className="hidden sm:inline-flex">
                        {questionCount > 0 ? `${questionCount} Qs (Batches of 3)` : 'Batches of 3 Qs'}
                      </Badge>
                    ) : (
                      <Badge variant="neutral" size="sm" className="hidden sm:inline-flex">
                        <Clock className="w-3 h-3 mr-1" />
                        {topic.durationMinutes} min
                      </Badge>
                    )}
                    <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-blue-600 transition-colors hidden sm:block" />
                  </div>
                </div>
                <p className="text-xs text-slate-600 line-clamp-2">{topic.description}</p>
                
                <div className="flex items-center gap-2 mt-3 sm:hidden">
                  {isPolynomials ? (
                    <Badge variant="brand" size="sm">
                      {questionCount > 0 ? `${questionCount} Qs` : 'Batches of 3 Qs'}
                    </Badge>
                  ) : (
                    <Badge variant="neutral" size="sm">
                      <Clock className="w-3 h-3 mr-1" />
                      {topic.durationMinutes} min
                    </Badge>
                  )}
                </div>
              </div>
            </div>
          </Card>
        );
      })}
    </div>
  );
};
