import React, { useEffect, useState } from 'react';
import { Chapter, ChapterTextbookContent } from '../../types/academic';
import { useClassesState } from './ClassesStateContext';
import { useUserPreferences } from '../../context/UserPreferencesContext';
import { loadChapterModule } from '../../data/chapters/registry';
import { StudyHeaderStrip } from './StudyHeaderStrip';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { EmptyState } from '../../components/ui/EmptyState';
import {
  AlertCircle,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  HelpCircle,
  Loader2,
} from 'lucide-react';

interface ChapterContentViewProps {
  chapter: Chapter;
}

export const ChapterContentView: React.FC<ChapterContentViewProps> = ({ chapter }) => {
  const { board } = useUserPreferences();
  const { selectedSubject, setSelectedChapter } = useClassesState();
  const [content, setContent] = useState<ChapterTextbookContent | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [retryTick, setRetryTick] = useState(0);
  const [collapsedSections, setCollapsedSections] = useState<Record<string, boolean>>({});

  useEffect(() => {
    let active = true;
    const loadContent = async () => {
      setLoading(true);
      setError(null);
      try {
        const mod = await loadChapterModule(chapter.id, board);
        if (active) {
          setContent(mod && mod.mode === 'textbook-qa' ? mod.content : null);
        }
      } catch (err) {
        console.error('Failed to load chapter content module', err);
        if (active) {
          setError('Unable to load chapter study material right now. Please try again.');
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };
    loadContent();
    return () => {
      active = false;
    };
  }, [chapter.id, board, retryTick]);

  const toggleSection = (sectionId: string) => {
    setCollapsedSections((prev) => ({
      ...prev,
      [sectionId]: !prev[sectionId],
    }));
  };

  const backLabel = selectedSubject ? `Back to ${selectedSubject.name}` : 'Back to Chapters';

  if (loading) {
    return (
      <div className="space-y-4">
        <StudyHeaderStrip
          backLabel={backLabel}
          onBack={() => setSelectedChapter(null)}
          title={chapter.name}
          subtitle={chapter.description}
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
          title={chapter.name}
        />
        <EmptyState
          title="Could not load chapter"
          description={error}
          icon={<AlertCircle className="w-6 h-6 text-rose-600" />}
          actionLabel="Try Again"
          onAction={() => setRetryTick((t) => t + 1)}
        />
      </div>
    );
  }

  if (!content) {
    return (
      <div className="space-y-4">
        <StudyHeaderStrip
          backLabel={backLabel}
          onBack={() => setSelectedChapter(null)}
          title={chapter.name}
        />
        <EmptyState
          title="Chapter content coming soon"
          description="Questions and answers for this chapter are being prepared."
          icon={<BookOpen className="w-6 h-6 text-blue-600" />}
          actionLabel={backLabel}
          onAction={() => setSelectedChapter(null)}
        />
      </div>
    );
  }

  const readySections = content.sections.filter((s) => s.questions.length > 0);
  const totalQuestions = readySections.reduce((sum, s) => sum + s.questions.length, 0);

  return (
    <div className="space-y-4 pb-8 min-w-0 max-w-full">
      {/* Unified Compact Study Header Strip (aligned with Polynomials Overview & Exercise 1) */}
      <StudyHeaderStrip
        backLabel={backLabel}
        onBack={() => setSelectedChapter(null)}
        title={content.chapterTitle}
        subtitle={content.poet ? `कवि: ${content.poet}` : undefined}
        statusSlot={
          <div className="flex items-center gap-2 text-xs text-slate-600 tabular-nums whitespace-nowrap">
            <span className="font-semibold text-emerald-700">{totalQuestions} प्रश्न</span>
            <span className="text-slate-300" aria-hidden="true">·</span>
            <span>
              {readySections.length} / {content.sections.length} अनुभाग तैयार
            </span>
          </div>
        }
      />

      {/* Sections List */}
      <div className="space-y-3.5 min-w-0 max-w-full">
        {content.sections.map((section, idx) => {
          const hasQuestions = section.questions.length > 0;
          const isCollapsed = Boolean(collapsedSections[section.id]);

          // Empty upcoming sections: collapsed, visually muted, non-expandable Coming Soon rows
          if (!hasQuestions) {
            return (
              <div
                key={section.id}
                aria-disabled="true"
                className="w-full px-4 py-3.5 sm:px-5 sm:py-4 rounded-xl bg-slate-50/75 border border-slate-200/80 flex items-center justify-between gap-3 cursor-default select-none"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className="w-7 h-7 rounded-lg bg-white border border-slate-200 text-slate-500 font-mono tabular-nums font-semibold text-xs flex items-center justify-center shrink-0">
                    {idx + 1}
                  </span>
                  <div className="min-w-0">
                    <h2 className="text-sm sm:text-base font-semibold text-slate-700 tracking-tight truncate">
                      {section.title}
                    </h2>
                    {section.description && (
                      <p className="text-xs text-slate-500 mt-0.5 line-clamp-1">
                        {section.description}
                      </p>
                    )}
                  </div>
                </div>

                <Badge variant="neutral" size="sm" className="shrink-0">
                  Coming Soon
                </Badge>
              </div>
            );
          }

          return (
            <Card
              key={section.id}
              padding="none"
              className="overflow-hidden border-slate-200 shadow-2xs min-w-0 max-w-full"
            >
              <button
                type="button"
                onClick={() => toggleSection(section.id)}
                aria-expanded={!isCollapsed}
                className="w-full px-4 py-3.5 sm:px-5 sm:py-4 bg-slate-50/90 hover:bg-slate-100/70 border-b border-slate-200 flex items-center justify-between gap-3 text-left cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-500"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className="w-7 h-7 rounded-lg bg-blue-50 border border-blue-200/80 text-blue-700 font-mono tabular-nums font-bold text-xs flex items-center justify-center shrink-0">
                    {idx + 1}
                  </span>
                  <div className="min-w-0">
                    <h2 className="text-sm sm:text-base font-bold text-slate-900 tracking-tight">
                      {section.title}
                    </h2>
                    {section.description && (
                      <p className="text-xs text-slate-600 mt-0.5 line-clamp-1">
                        {section.description}
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <Badge variant="brand" size="sm" className="tabular-nums">
                    {section.questions.length} प्रश्न
                  </Badge>
                  {isCollapsed ? (
                    <ChevronDown className="w-4 h-4 text-slate-500" />
                  ) : (
                    <ChevronUp className="w-4 h-4 text-slate-500" />
                  )}
                </div>
              </button>

              {!isCollapsed && (
                <div className="p-4 sm:p-5 space-y-3.5 bg-white min-w-0 max-w-full">
                  {section.questions.map((q) => {
                    const hasSubParts = Boolean(q.subParts && q.subParts.length > 0);
                    const hasQuestionText = Boolean(q.question && q.question.trim().length > 0);
                    const hasAnswerText = Boolean(q.answer && q.answer.trim().length > 0);

                    return (
                      <div
                        key={q.id}
                        className="p-3.5 sm:p-4 rounded-xl border border-slate-200/90 bg-white space-y-3 min-w-0 max-w-full overflow-x-auto"
                      >
                        {/* Question Header */}
                        <div className="flex items-start gap-2.5 sm:gap-3 min-w-0">
                          <span className="px-2 py-0.5 rounded-md bg-blue-50 border border-blue-200/60 text-blue-700 font-bold text-xs tabular-nums shrink-0 inline-flex items-center gap-1">
                            <HelpCircle className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                            प्रश्न {q.questionNumber}
                          </span>

                          {hasQuestionText && (
                            <p className="text-sm font-semibold text-slate-900 leading-relaxed whitespace-pre-line flex-1 min-w-0">
                              {q.question}
                            </p>
                          )}
                        </div>

                        {/* Sub-parts (e.g., Question 7 (क), (ख)) */}
                        {hasSubParts && (
                          <div className="space-y-3 pl-3 sm:pl-5 border-l border-slate-200 ml-2">
                            {q.subParts?.map((sub) => {
                              const hasSubQuestion = Boolean(
                                sub.question && sub.question.trim().length > 0
                              );
                              const hasSubAnswer = Boolean(
                                sub.answer && sub.answer.trim().length > 0
                              );

                              return (
                                <div
                                  key={sub.id}
                                  className="p-3 rounded-lg bg-slate-50/70 border border-slate-200/80 space-y-2"
                                >
                                  <div className="flex items-start gap-2 min-w-0">
                                    <span className="px-2 py-0.5 rounded bg-white border border-slate-200 text-slate-800 font-bold text-xs shrink-0">
                                      उप-प्रश्न {sub.label}
                                    </span>
                                    {hasSubQuestion && (
                                      <p className="text-sm font-medium text-slate-900 whitespace-pre-line flex-1 min-w-0">
                                        {sub.question}
                                      </p>
                                    )}
                                  </div>

                                  {hasSubAnswer && (
                                    <div className="bg-white border border-emerald-200/80 p-3 rounded-lg text-sm text-slate-800">
                                      <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-700 mb-1">
                                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                                        <span>उत्तर:</span>
                                      </div>
                                      <p className="leading-relaxed whitespace-pre-line">
                                        {sub.answer}
                                      </p>
                                    </div>
                                  )}
                                </div>
                              );
                            })}
                          </div>
                        )}

                        {/* Direct Answer */}
                        {!hasSubParts && hasAnswerText && (
                          <div className="bg-slate-50 border border-emerald-200/70 p-3 rounded-lg text-sm text-slate-800">
                            <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-700 mb-1">
                              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                              <span>उत्तर:</span>
                            </div>
                            <p className="leading-relaxed whitespace-pre-line">{q.answer}</p>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </Card>
          );
        })}
      </div>
    </div>
  );
};
