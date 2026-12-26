import React, { useEffect, useState } from 'react';
import { Topic } from '../../types/academic';
import { fetchTopicsByChapter } from '../../data/mockAcademicData';
import { useClassesState } from './ClassesStateContext';
import { useUserPreferences } from '../../context/UserPreferencesContext';
import {
  getPolynomialsQuestions,
  InteractiveExerciseQuestion,
} from '../../data/cgbseClass10MathPolynomialsData';
import { loadChapterModule } from '../../data/chapters/registry';
import { ExercisesChapterModule } from '../../data/chapters/types';
import { getModuleExerciseQuestions } from '../../utils/exerciseStorage';
import { StudyHeaderStrip } from './StudyHeaderStrip';
import { Badge } from '../../components/ui/Badge';
import { EmptyState } from '../../components/ui/EmptyState';
import {
  AlertCircle,
  ArrowRight,
  Calculator,
  CheckCircle2,
  Clock,
  FileText,
  LayoutTemplate,
  Loader2,
  Play,
} from 'lucide-react';

export const TopicsView: React.FC = () => {
  const { board } = useUserPreferences();
  const { selectedSubject, selectedChapter, setSelectedChapter, setSelectedTopic } =
    useClassesState();
  const [topics, setTopics] = useState<Topic[]>([]);
  const [exerciseModule, setExerciseModule] = useState<ExercisesChapterModule | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [retryTick, setRetryTick] = useState(0);

  useEffect(() => {
    if (!selectedChapter) return;

    let active = true;
    const loadTopics = async () => {
      setLoading(true);
      setError(null);
      try {
        const [chapterMod, fetchedTopics] = await Promise.all([
          loadChapterModule(selectedChapter.id, board),
          fetchTopicsByChapter(
            selectedChapter.id,
            selectedChapter.name,
            board,
            selectedChapter.totalTopics
          ),
        ]);
        if (active) {
          setExerciseModule(chapterMod && chapterMod.mode === 'exercises' ? chapterMod : null);
          setTopics(fetchedTopics.sort((a, b) => a.order - b.order));
        }
      } catch (err) {
        console.error('Failed to load chapter exercises', err);
        if (active) {
          setError(`Unable to load exercises for ${selectedChapter.name}. Please try again.`);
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

  const isExercisesMode =
    Boolean(exerciseModule) || selectedChapter.id === 'cgbse-g10-math-c1';
  const backLabel = selectedSubject ? `Back to ${selectedSubject.name}` : 'Back to Chapters';

  if (loading) {
    return (
      <div className="space-y-4">
        <StudyHeaderStrip
          backLabel={backLabel}
          onBack={() => setSelectedChapter(null)}
          title={selectedChapter.name}
          subtitle={selectedChapter.description}
        />
        <div className="flex justify-center items-center py-16">
          <Loader2 className="w-7 h-7 animate-spin text-blue-600" />
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="space-y-4">
        <StudyHeaderStrip
          backLabel={backLabel}
          onBack={() => setSelectedChapter(null)}
          title={selectedChapter.name}
        />
        <EmptyState
          title="Could not load chapter content"
          description={error}
          icon={<AlertCircle className="w-6 h-6 text-rose-600" />}
          actionLabel="Try Again"
          onAction={() => setRetryTick((t) => t + 1)}
        />
      </div>
    );
  }

  if (topics.length === 0) {
    return (
      <div className="space-y-4">
        <StudyHeaderStrip
          backLabel={backLabel}
          onBack={() => setSelectedChapter(null)}
          title={selectedChapter.name}
        />
        <EmptyState
          title={`No exercises found in ${selectedChapter.name}`}
          description="We are currently adding study material for this chapter. Please check back later."
          icon={<LayoutTemplate className="w-6 h-6" />}
        />
      </div>
    );
  }

  const getTypeIcon = (type: string, isExercise?: boolean) => {
    if (isExercise) return <Calculator className="w-4 h-4" />;
    switch (type) {
      case 'video':
        return <Play className="w-4 h-4" />;
      case 'reading':
        return <FileText className="w-4 h-4" />;
      case 'interactive':
        return <LayoutTemplate className="w-4 h-4" />;
      default:
        return <FileText className="w-4 h-4" />;
    }
  };

  const getExerciseStats = (topic: Topic) => {
    if (!isExercisesMode) {
      return { isReady: true, questionCount: 0, solvedCount: 0, hasStarted: false };
    }
    const moduleMeta = exerciseModule?.exercises.find((e) => e.id === topic.id);
    const liveQuestions: InteractiveExerciseQuestion[] = exerciseModule?.storageKeyPrefix
      ? getModuleExerciseQuestions(
          exerciseModule.storageKeyPrefix,
          topic.id,
          exerciseModule.verifiedQuestionsByExerciseId[topic.id] ?? []
        )
      : (getPolynomialsQuestions(topic.id) as InteractiveExerciseQuestion[]);
    const questionCount = moduleMeta ? moduleMeta.questionCount : liveQuestions.length;
    const isReady = questionCount > 0;
    const solvedCount = isReady
      ? liveQuestions.filter((q) => Boolean(q.isSubmitted && q.isCorrect)).length
      : 0;
    const hasStarted = isReady
      ? liveQuestions.some((q) => Boolean(q.isSubmitted || (q.attemptsCount && q.attemptsCount > 0)))
      : false;
    return { isReady, questionCount, solvedCount, hasStarted };
  };

  const readyCount = topics.filter((t) => getExerciseStats(t).isReady).length;

  return (
    <div className="space-y-4">
      <StudyHeaderStrip
        backLabel={backLabel}
        onBack={() => setSelectedChapter(null)}
        title={exerciseModule?.title || selectedChapter.name}
        subtitle={exerciseModule?.subtitle || selectedChapter.description}
        statusSlot={
          isExercisesMode ? (
            <div className="text-xs font-medium text-slate-600 tabular-nums whitespace-nowrap">
              <strong className="font-semibold text-emerald-700">{readyCount}</strong> of{' '}
              {topics.length} {topics.length === 1 ? 'Exercise' : 'Exercises'} Ready
            </div>
          ) : (
            <div className="text-xs font-medium text-slate-600 tabular-nums whitespace-nowrap">
              {topics.length} Topics
            </div>
          )
        }
      />

      <div className="space-y-3">
        {topics.map((topic) => {
          const stats = getExerciseStats(topic);
          const orderLabel = topic.order.toString().padStart(2, '0');

          if (!stats.isReady) {
            return (
              <div
                key={topic.id}
                aria-disabled="true"
                className="w-full bg-slate-50/75 border border-slate-200/75 rounded-xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 cursor-default select-none"
              >
                <div className="flex items-start gap-3.5 min-w-0">
                  <div className="w-9 h-9 rounded-lg bg-white border border-slate-200 text-slate-400 flex items-center justify-center shrink-0">
                    {getTypeIcon(topic.type, isExercisesMode)}
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-sm font-semibold text-slate-700 tracking-tight">
                      <span className="font-mono tabular-nums text-slate-500 mr-1.5">
                        {orderLabel}
                      </span>
                      {topic.name}
                    </h3>
                    <p className="text-xs text-slate-500 mt-1 line-clamp-1">
                      {topic.description}
                    </p>
                  </div>
                </div>

                <div className="flex items-center shrink-0 self-start sm:self-center pl-12 sm:pl-0">
                  <Badge variant="neutral" size="sm">
                    Coming Soon
                  </Badge>
                </div>
              </div>
            );
          }

          return (
            <button
              key={topic.id}
              type="button"
              onClick={() => setSelectedTopic(topic)}
              className="w-full text-left bg-white border border-slate-200/90 rounded-xl shadow-2xs hover:shadow-md hover:border-blue-300 transition-all duration-200 cursor-pointer p-4 sm:p-5 group flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
            >
              <div className="flex items-start gap-3.5 min-w-0">
                <div className="w-9 h-9 rounded-lg bg-blue-50 border border-blue-100 text-blue-600 flex items-center justify-center shrink-0">
                  {getTypeIcon(topic.type, isExercisesMode)}
                </div>
                <div className="min-w-0">
                  <h3 className="text-sm font-bold text-slate-900 group-hover:text-blue-700 transition-colors tracking-tight">
                    <span className="font-mono tabular-nums text-blue-600 mr-1.5">
                      {orderLabel}
                    </span>
                    {topic.name}
                  </h3>
                  <p className="text-xs text-slate-600 mt-1 line-clamp-2">
                    {topic.description}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 shrink-0 self-start sm:self-center pl-12 sm:pl-0">
                {isExercisesMode && stats.hasStarted && (
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 tabular-nums whitespace-nowrap">
                    <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                    {stats.solvedCount} / {stats.questionCount} Solved
                  </span>
                )}
                {isExercisesMode ? (
                  <Badge variant="brand" size="sm" className="tabular-nums">
                    {stats.questionCount} {stats.questionCount === 1 ? 'Question' : 'Questions'}
                  </Badge>
                ) : (
                  <Badge variant="neutral" size="sm" className="tabular-nums">
                    <Clock className="w-3 h-3 mr-1" />
                    {topic.durationMinutes} min
                  </Badge>
                )}
                <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-blue-600 group-hover:translate-x-0.5 transition-all hidden sm:block shrink-0" />
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
