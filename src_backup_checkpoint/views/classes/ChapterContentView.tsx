import React, { useState } from 'react';
import { Chapter } from '../../types/academic';
import { getChapterTextbookContent } from '../../data/cgbseClass10HindiCh1Data';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { BookOpen, User, HelpCircle, CheckCircle2, ChevronDown, ChevronUp, FileQuestion, Sparkles } from 'lucide-react';

interface ChapterContentViewProps {
  chapter: Chapter;
}

export const ChapterContentView: React.FC<ChapterContentViewProps> = ({ chapter }) => {
  const content = getChapterTextbookContent(chapter.id);
  const [collapsedSections, setCollapsedSections] = useState<Record<string, boolean>>({});

  const toggleSection = (sectionId: string) => {
    setCollapsedSections((prev) => ({
      ...prev,
      [sectionId]: !prev[sectionId],
    }));
  };

  if (!content) {
    return null;
  }

  return (
    <div className="space-y-6">
      {/* Chapter Overview Header */}
      <Card padding="lg" className="border-slate-200 bg-linear-to-r from-rose-50/50 via-white to-blue-50/40">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <Badge variant="brand" size="sm">
                अध्याय 01
              </Badge>
              <Badge variant="neutral" size="sm">
                CGBSE कक्षा 10 हिन्दी
              </Badge>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
              {content.chapterTitle}
            </h1>
            {content.poet && (
              <div className="flex items-center gap-1.5 text-sm font-medium text-slate-700">
                <User className="w-4 h-4 text-rose-600 shrink-0" />
                <span>कवि: <strong className="text-slate-900">{content.poet}</strong></span>
              </div>
            )}
          </div>
          <div className="flex items-center gap-2 self-start sm:self-center shrink-0">
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-xs text-slate-600 shadow-2xs">
              <BookOpen className="w-4 h-4 text-blue-600 shrink-0" />
              <span>4 अनुभाग तैयार (4 Sections Prepared)</span>
            </div>
          </div>
        </div>
      </Card>

      {/* Sections List */}
      <div className="space-y-5">
        {content.sections.map((section, idx) => {
          const isCollapsed = Boolean(collapsedSections[section.id]);
          const hasQuestions = section.questions.length > 0;

          return (
            <Card key={section.id} padding="none" className="overflow-hidden border-slate-200 shadow-2xs">
              {/* Section Heading Banner */}
              <div
                onClick={() => toggleSection(section.id)}
                className="w-full px-5 py-4 bg-slate-50/90 hover:bg-slate-100/70 border-b border-slate-200 flex items-center justify-between gap-3 text-left cursor-pointer transition-colors"
                role="button"
                tabIndex={0}
                aria-expanded={!isCollapsed}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className="w-7 h-7 rounded-lg bg-white border border-slate-200 text-slate-700 font-bold text-xs flex items-center justify-center shrink-0 shadow-2xs">
                    {idx + 1}
                  </span>
                  <div>
                    <h2 className="text-base sm:text-lg font-bold text-slate-900 tracking-tight">
                      {section.title}
                    </h2>
                    {section.description && (
                      <p className="text-xs text-slate-500 mt-0.5">{section.description}</p>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <Badge variant="neutral" size="sm">
                    {hasQuestions ? `${section.questions.length} प्रश्न` : 'संरचना तैयार'}
                  </Badge>
                  {isCollapsed ? (
                    <ChevronDown className="w-4 h-4 text-slate-400" />
                  ) : (
                    <ChevronUp className="w-4 h-4 text-slate-400" />
                  )}
                </div>
              </div>

              {/* Section Body with Question → Answer Support */}
              {!isCollapsed && (
                <div className="p-5 space-y-4 bg-white">
                  {hasQuestions ? (
                    <div className="space-y-4">
                      {section.questions.map((q) => {
                        const hasSubParts = Boolean(q.subParts && q.subParts.length > 0);
                        const hasQuestionText = Boolean(q.question && q.question.trim().length > 0);
                        const hasAnswerText = Boolean(q.answer && q.answer.trim().length > 0);

                        return (
                          <div
                            key={q.id}
                            className="p-4 rounded-xl border border-slate-200/90 bg-white hover:border-slate-300 transition-colors shadow-2xs space-y-3"
                          >
                            {/* Question Header */}
                            <div className="flex items-start gap-3">
                              <span className="px-2.5 py-1 rounded-md bg-blue-50 border border-blue-200/60 text-blue-700 font-bold text-xs shrink-0 flex items-center gap-1.5">
                                <HelpCircle className="w-3.5 h-3.5 text-blue-600" />
                                प्रश्न {q.questionNumber}
                              </span>

                              <div className="flex-1 min-w-0">
                                {hasQuestionText ? (
                                  <p className="text-sm font-semibold text-slate-900 leading-relaxed whitespace-pre-line">
                                    {q.question}
                                  </p>
                                ) : (
                                  <div className="flex items-center gap-2 text-xs text-slate-600 py-0.5">
                                    <FileQuestion className="w-3.5 h-3.5 text-slate-600" />
                                    <span>
                                      प्रश्न {q.questionNumber} संरचना तैयार (Question {q.questionNumber} slot ready for Q&A insertion)
                                    </span>
                                  </div>
                                )}
                              </div>
                            </div>

                            {/* Sub-parts for Question 7 (e.g. (क), (ख)) */}
                            {hasSubParts && (
                              <div className="space-y-3 pl-3 sm:pl-6 border-l-2 border-blue-100 ml-3">
                                {q.subParts?.map((sub) => {
                                  const hasSubQuestion = Boolean(sub.question && sub.question.trim().length > 0);
                                  const hasSubAnswer = Boolean(sub.answer && sub.answer.trim().length > 0);

                                  return (
                                    <div
                                      key={sub.id}
                                      className="p-3.5 rounded-lg bg-slate-50/70 border border-slate-200/80 space-y-2"
                                    >
                                      <div className="flex items-start gap-2">
                                        <span className="px-2 py-0.5 rounded bg-white border border-slate-200 text-slate-800 font-bold text-xs shrink-0 shadow-2xs">
                                          उप-प्रश्न {sub.label}
                                        </span>
                                        <div className="flex-1">
                                          {hasSubQuestion ? (
                                            <p className="text-sm font-medium text-slate-900 whitespace-pre-line">
                                              {sub.question}
                                            </p>
                                          ) : (
                                            <p className="text-xs text-slate-600">
                                              उप-प्रश्न {sub.label} स्लॉट तैयार (Sub-part {sub.label} slot ready)
                                            </p>
                                          )}
                                        </div>
                                      </div>

                                      {/* Sub-part Answer */}
                                      {hasSubAnswer ? (
                                        <div className="mt-2 pl-3 border-l-2 border-emerald-400 bg-white p-3 rounded-md text-sm text-slate-800">
                                          <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-700 mb-1">
                                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                                            <span>उत्तर:</span>
                                          </div>
                                          <p className="leading-relaxed whitespace-pre-line">{sub.answer}</p>
                                        </div>
                                      ) : (
                                        <div className="text-[11px] text-slate-600 pl-2">
                                          उत्तर प्रारूप: Question → Answer (Q&A ready for insertion)
                                        </div>
                                      )}
                                    </div>
                                  );
                                })}
                              </div>
                            )}

                            {/* Direct Question Answer (When no sub-parts) */}
                            {!hasSubParts && hasAnswerText && (
                              <div className="mt-2 pl-3 border-l-2 border-emerald-400 bg-slate-50 p-3 rounded-md text-sm text-slate-800">
                                <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-700 mb-1">
                                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                                  <span>उत्तर:</span>
                                </div>
                                <p className="leading-relaxed whitespace-pre-line">{q.answer}</p>
                              </div>
                            )}

                            {!hasSubParts && !hasAnswerText && !hasQuestionText && (
                              <div className="text-[11px] text-slate-600 pl-3">
                                प्रारूप: Question → Answer (तैयार प्रारूप — Q&A will be inserted here)
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  ) : (
                    /* When section questions array is empty (awaiting user Q&A input) */
                    <div className="p-5 rounded-xl border border-dashed border-slate-300 bg-slate-50/50 flex flex-col items-center justify-center text-center space-y-2">
                      <div className="w-8 h-8 rounded-full bg-white border border-slate-200 flex items-center justify-center shadow-2xs">
                        <Sparkles className="w-4 h-4 text-blue-600" />
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-slate-700">
                          {section.title} — प्रश्नोत्तर संरचना तैयार
                        </p>
                        <p className="text-[11px] text-slate-600 mt-0.5">
                          प्रश्नोत्तर प्रविष्टि के लिए तैयार • Question → Answer structure ready for supplied content insertion
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </Card>
          );
        })}
      </div>
    </div>
  );
};
