import React, { useState } from 'react';
import { cgbseClass10HindiChapter1Data } from '../../data/cgbseClass10HindiChapter1Data';
import { useClassesState } from './ClassesStateContext';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import {
  BookOpen,
  Compass,
  Sparkles,
  FolderKanban,
  ArrowLeft,
  ArrowRight,
  User,
  GraduationCap,
  Layers,
  ChevronRight,
  HelpCircle,
  CheckCircle2,
} from 'lucide-react';

export const CgbseClass10HindiChapter1View: React.FC = () => {
  const { setSelectedChapter } = useClassesState();
  const [activeSectionId, setActiveSectionId] = useState<string>('abhyas');

  const chapter = cgbseClass10HindiChapter1Data;
  const currentSection = chapter.sections.find((s) => s.id === activeSectionId) || chapter.sections[0];
  const currentIndex = chapter.sections.findIndex((s) => s.id === activeSectionId);
  const prevSection = currentIndex > 0 ? chapter.sections[currentIndex - 1] : null;
  const nextSection = currentIndex < chapter.sections.length - 1 ? chapter.sections[currentIndex + 1] : null;

  const getSectionIcon = (iconName: string) => {
    switch (iconName) {
      case 'BookOpen':
        return <BookOpen className="w-4 h-4" />;
      case 'Compass':
        return <Compass className="w-4 h-4" />;
      case 'Sparkles':
        return <Sparkles className="w-4 h-4" />;
      case 'FolderKanban':
        return <FolderKanban className="w-4 h-4" />;
      default:
        return <BookOpen className="w-4 h-4" />;
    }
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Top Navigation & Breadcrumb Helper */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <button
          onClick={() => setSelectedChapter(null)}
          className="inline-flex items-center gap-2 text-xs font-semibold text-slate-600 hover:text-blue-600 transition-colors w-fit group"
        >
          <div className="w-6 h-6 rounded-md bg-slate-100 group-hover:bg-blue-50 border border-slate-200 group-hover:border-blue-200 flex items-center justify-center transition-colors">
            <ArrowLeft className="w-3.5 h-3.5 group-hover:text-blue-600" />
          </div>
          <span>हिन्दी के सभी अध्याय पर वापस जाएँ</span>
        </button>

        <div className="flex items-center gap-2">
          <Badge variant="brand" size="sm">
            <GraduationCap className="w-3 h-3 mr-1" />
            {chapter.board} • कक्षा {chapter.class}
          </Badge>
          <Badge variant="neutral" size="sm">
            {chapter.subject} • अध्याय {chapter.chapterNumber}
          </Badge>
        </div>
      </div>

      {/* Chapter Information Banner */}
      <Card padding="lg" className="border-blue-100 bg-gradient-to-br from-white via-blue-50/20 to-indigo-50/20 relative overflow-hidden">
        <div className="relative z-10 space-y-3">
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 font-medium">
            <span className="inline-flex items-center px-2 py-0.5 rounded bg-blue-100/70 text-blue-800 font-bold">
              अध्याय {chapter.chapterNumber}
            </span>
            <ChevronRight className="w-3 h-3 text-slate-400" />
            <span>इकाई 1: प्रकृति व पर्यावरण</span>
          </div>

          <div className="flex flex-col md:flex-row md:items-baseline justify-between gap-2">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              {chapter.chapterTitle}
            </h1>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-50 border border-rose-200 text-rose-800 text-xs font-bold w-fit">
              <User className="w-3.5 h-3.5 text-rose-600" />
              <span>कवि: {chapter.poet}</span>
            </div>
          </div>

          <p className="text-xs sm:text-sm text-slate-600 max-w-3xl leading-relaxed">
            {chapter.overview}
          </p>
        </div>
      </Card>

      {/* Clean Content Navigation Bar */}
      <div className="border-b border-slate-200">
        <div className="flex items-center gap-1 overflow-x-auto no-scrollbar pb-px">
          {chapter.sections.map((section) => {
            const isActive = section.id === activeSectionId;
            return (
              <button
                key={section.id}
                onClick={() => setActiveSectionId(section.id)}
                className={`flex items-center gap-2 px-4 py-3 text-xs sm:text-sm font-bold border-b-2 transition-all whitespace-nowrap cursor-pointer ${
                  isActive
                    ? 'border-blue-600 text-blue-700 bg-blue-50/40 rounded-t-lg'
                    : 'border-transparent text-slate-600 hover:text-slate-900 hover:border-slate-300'
                }`}
              >
                <span className={isActive ? 'text-blue-600' : 'text-slate-400'}>
                  {getSectionIcon(section.iconName)}
                </span>
                <span>{section.title}</span>
                <span
                  className={`text-[11px] px-1.5 py-0.5 rounded-full font-semibold ${
                    isActive ? 'bg-blue-100 text-blue-800' : 'bg-slate-100 text-slate-500'
                  }`}
                >
                  {section.badge}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Current Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pt-1">
        <div>
          <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-blue-600" />
            {currentSection.title}
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">{currentSection.description}</p>
        </div>
        <Badge variant="neutral" size="sm" className="w-fit self-start sm:self-auto">
          कुल {currentSection.questions.length} प्रश्न उपलब्ध
        </Badge>
      </div>

      {/* Question - Answer Cards List */}
      <div className="space-y-5">
        {currentSection.questions.map((item) => (
          <Card key={item.id} padding="lg" className="border-slate-200/90 shadow-2xs hover:border-slate-300 transition-colors">
            <div className="space-y-4">
              {/* Question Header & Prompt */}
              <div className="flex items-start gap-3">
                <span className="shrink-0 px-2.5 py-1 rounded-md bg-blue-50 border border-blue-200/80 text-blue-700 text-xs font-bold tracking-tight">
                  {item.questionNumber}
                </span>
                <h3 className="text-sm sm:text-base font-bold text-slate-900 leading-snug pt-0.5">
                  {item.question}
                </h3>
              </div>

              {/* Answer Body */}
              <div className="pl-0 sm:pl-3 border-l-0 sm:border-l-2 sm:border-slate-100 sm:ml-4 space-y-3">
                <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-400">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                  <span>उत्तर :</span>
                </div>

                <div className="text-xs sm:text-sm text-slate-700 leading-relaxed space-y-2 whitespace-pre-line font-normal">
                  {item.answer}
                </div>

                {/* Optional Table Presentation if present */}
                {item.tableData && (
                  <div className="mt-3 overflow-x-auto rounded-lg border border-slate-200 bg-white">
                    <table className="w-full text-left text-xs border-collapse">
                      <thead className="bg-slate-50 border-b border-slate-200 text-slate-800 font-bold">
                        <tr>
                          {item.tableData.headers.map((header, idx) => (
                            <th key={idx} className="py-2.5 px-3 border-r last:border-r-0 border-slate-200">
                              {header}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 text-slate-700">
                        {item.tableData.rows.map((row, rowIdx) => (
                          <tr key={rowIdx} className="hover:bg-slate-50/60 transition-colors">
                            {row.map((cell, cellIdx) => (
                              <td
                                key={cellIdx}
                                className={`py-2.5 px-3 border-r last:border-r-0 border-slate-200 align-top ${
                                  cellIdx === 0 && row.length > 3 ? 'font-mono text-center font-semibold' : ''
                                }`}
                              >
                                {cell}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Section Navigation Footer (Previous / Next Section) */}
      <div className="pt-6 mt-4 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="w-full sm:w-1/2 flex justify-start">
          {prevSection ? (
            <Button
              variant="ghost"
              leftIcon={<ArrowLeft className="w-4 h-4" />}
              onClick={() => setActiveSectionId(prevSection.id)}
              className="w-full sm:w-auto justify-start h-auto py-2.5 px-3"
            >
              <div className="flex flex-col items-start ml-1 text-left">
                <span className="text-[10px] font-bold uppercase text-slate-400 tracking-wider">पिछला खंड</span>
                <span className="text-xs font-bold text-slate-800 truncate max-w-[200px]">{prevSection.shortTitle}</span>
              </div>
            </Button>
          ) : (
            <div />
          )}
        </div>

        <div className="w-full sm:w-1/2 flex justify-end">
          {nextSection && (
            <Button
              variant="outline"
              rightIcon={<ArrowRight className="w-4 h-4" />}
              onClick={() => setActiveSectionId(nextSection.id)}
              className="w-full sm:w-auto justify-end h-auto py-2.5 px-3 text-blue-600 border-blue-200 hover:bg-blue-50"
            >
              <div className="flex flex-col items-end mr-1 text-right">
                <span className="text-[10px] font-bold uppercase text-blue-500 tracking-wider">अगला खंड</span>
                <span className="text-xs font-bold text-slate-900 truncate max-w-[200px]">{nextSection.shortTitle}</span>
              </div>
            </Button>
          )}
        </div>
      </div>
    </div>
  );
};
