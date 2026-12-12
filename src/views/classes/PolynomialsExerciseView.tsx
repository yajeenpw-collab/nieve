/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useMemo } from 'react';
import { Topic, Chapter } from '../../types/academic';
import { useClassesState } from './ClassesStateContext';
import {
  POLYNOMIALS_EXERCISES,
  PolynomialDivisionQuestion,
  getPolynomialsQuestions,
  submitDivisionAttempt,
  resetDivisionAttempt,
  revealDivisionSolution,
  hideDivisionSolution,
} from '../../data/cgbseClass10MathPolynomialsData';
import { StudyHeaderStrip } from './StudyHeaderStrip';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { EmptyState } from '../../components/ui/EmptyState';
import {
  AlertCircle,
  BookOpen,
  Calculator,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Circle,
  Eye,
  EyeOff,
  RotateCcw,
} from 'lucide-react';

interface PolynomialsExerciseViewProps {
  topic: Topic;
  chapter: Chapter;
}

export const PolynomialsExerciseView: React.FC<PolynomialsExerciseViewProps> = ({
  topic,
  chapter,
}) => {
  const { setSelectedTopic } = useClassesState();
  const isExercise1 = topic.id === 'cgbse-g10-math-c1-ex1';

  const [questions, setQuestions] = useState<PolynomialDivisionQuestion[]>([]);
  const [activeQuestionIndex, setActiveQuestionIndex] = useState<number>(0);
  const [quotientInput, setQuotientInput] = useState<string>('');
  const [remainderInput, setRemainderInput] = useState<string>('');

  // Load questions whenever the active exercise topic changes
  useEffect(() => {
    const loaded = getPolynomialsQuestions(topic.id) as PolynomialDivisionQuestion[];
    setQuestions(loaded);
    setActiveQuestionIndex(0);
  }, [topic.id]);

  const activeDivisionQuestion = useMemo(() => {
    if (!isExercise1 || questions.length === 0) return null;
    return questions[activeQuestionIndex] || null;
  }, [isExercise1, questions, activeQuestionIndex]);

  // Sync input fields when switching questions
  useEffect(() => {
    if (activeDivisionQuestion) {
      setQuotientInput(activeDivisionQuestion.userQuotient || '');
      setRemainderInput(activeDivisionQuestion.userRemainder || '');
    }
  }, [activeDivisionQuestion?.id]);

  const exerciseInfo = useMemo(() => {
    return (
      POLYNOMIALS_EXERCISES.find((e) => e.id === topic.id) || {
        id: topic.id,
        exerciseNumber: topic.order,
        title: topic.name,
        description: topic.description,
      }
    );
  }, [topic]);

  const solvedCount = useMemo(() => {
    if (!isExercise1) return 0;
    return questions.filter((q) => Boolean(q.isSubmitted && q.isCorrect)).length;
  }, [isExercise1, questions]);

  const progressPercent =
    questions.length > 0 ? Math.round((solvedCount / questions.length) * 100) : 0;

  const isSolutionVisible = useMemo(() => {
    if (!activeDivisionQuestion) return false;
    return Boolean(activeDivisionQuestion.isSubmitted || activeDivisionQuestion.solutionRevealed);
  }, [activeDivisionQuestion]);

  const handleCheckAnswer = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeDivisionQuestion) return;

    const updated = submitDivisionAttempt(
      topic.id,
      activeDivisionQuestion.id,
      quotientInput.trim(),
      remainderInput.trim()
    );
    setQuestions(updated);
  };

  const handleTryAgain = () => {
    if (!activeDivisionQuestion) return;
    const updated = resetDivisionAttempt(topic.id, activeDivisionQuestion.id);
    setQuestions(updated);
    setQuotientInput('');
    setRemainderInput('');
  };

  const handleToggleSolution = () => {
    if (!activeDivisionQuestion) return;
    if (activeDivisionQuestion.solutionRevealed && !activeDivisionQuestion.isSubmitted) {
      const updated = hideDivisionSolution(topic.id, activeDivisionQuestion.id);
      setQuestions(updated);
    } else {
      const updated = revealDivisionSolution(topic.id, activeDivisionQuestion.id);
      setQuestions(updated);
    }
  };

  const handleSwitchExercise = (ex: (typeof POLYNOMIALS_EXERCISES)[0]) => {
    const exQuestions = getPolynomialsQuestions(ex.id);
    if (exQuestions.length === 0) return;

    setSelectedTopic({
      id: ex.id,
      chapterId: chapter.id,
      name: ex.title,
      description: ex.description,
      order: ex.exerciseNumber,
      durationMinutes: 40,
      type: 'interactive',
    });
  };

  const variable = activeDivisionQuestion?.variable || 'x';
  const quotientPlaceholder = variable === 'y' ? 'e.g., y² + 2y' : 'e.g., x - 2';
  const remainderPlaceholder = 'e.g., 3';

  return (
    <div className="space-y-3.5 pb-10 min-w-0 max-w-full">
      {/* Single Compact Study Header Strip (keeps Question 1 immediately above the fold) */}
      <StudyHeaderStrip
        backLabel={`Back to ${chapter.name}`}
        onBack={() => setSelectedTopic(null)}
        title={isExercise1 ? `${exerciseInfo.title}: Polynomial Division` : exerciseInfo.title}
        statusSlot={
          isExercise1 && questions.length > 0 ? (
            <div className="flex items-center gap-2.5 text-xs">
              <span className="font-semibold text-slate-900 tabular-nums whitespace-nowrap">
                {solvedCount} / {questions.length} Solved
              </span>
              <div
                className="w-20 bg-slate-200 rounded-full h-1.5 overflow-hidden shrink-0"
                aria-hidden="true"
              >
                <div
                  className="bg-emerald-600 h-1.5 rounded-full transition-all duration-300"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
            </div>
          ) : undefined
        }
      />

      {/* Compact Exercise Switcher Bar (unbuilt exercises muted & non-clickable) */}
      <div
        className="flex items-center gap-1.5 overflow-x-auto pb-0.5 max-w-full"
        aria-label="Chapter exercises"
      >
        {POLYNOMIALS_EXERCISES.map((ex) => {
          const isActive = ex.id === topic.id;
          const exQuestionCount = getPolynomialsQuestions(ex.id).length;
          const isReady = exQuestionCount > 0;

          if (!isReady) {
            return (
              <span
                key={ex.id}
                aria-disabled="true"
                className="px-2.5 py-1.5 rounded-lg text-xs font-medium bg-slate-50 text-slate-500 border border-slate-200/80 shrink-0 inline-flex items-center gap-1.5 whitespace-nowrap cursor-default select-none"
              >
                <span>{ex.title}</span>
                <span className="text-[10px] font-medium text-slate-400">Coming Soon</span>
              </span>
            );
          }

          return (
            <button
              key={ex.id}
              type="button"
              onClick={() => handleSwitchExercise(ex)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors shrink-0 inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                isActive
                  ? 'bg-blue-600 text-white shadow-2xs'
                  : 'bg-white hover:bg-slate-50 text-slate-700 border border-slate-200'
              }`}
            >
              <span>{ex.title}</span>
              <span
                className={`text-[11px] font-medium tabular-nums ${
                  isActive ? 'text-blue-100' : 'text-slate-500'
                }`}
              >
                {exQuestionCount} {exQuestionCount === 1 ? 'Q' : 'Qs'}
              </span>
            </button>
          );
        })}
      </div>

      {/* Exercise 1 Interactive Polynomial Division Workflow */}
      {isExercise1 && activeDivisionQuestion ? (
        <div className="space-y-3.5 min-w-0 max-w-full">
          {/* Compact Question Stepper (Q1, Q2, Q3) */}
          <div className="grid grid-cols-3 gap-2" role="tablist" aria-label="Exercise questions">
            {questions.map((q, idx) => {
              const isActive = idx === activeQuestionIndex;
              const isSolved = Boolean(q.isSubmitted && q.isCorrect);
              const hasAttempted = Boolean(q.isSubmitted && !q.isCorrect);

              return (
                <button
                  key={q.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveQuestionIndex(idx)}
                  className={`flex items-center justify-between px-2.5 sm:px-3 py-2 rounded-lg border text-left transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                    isActive
                      ? 'border-blue-600 bg-blue-50/60 ring-1 ring-blue-600'
                      : 'border-slate-200 hover:border-slate-300 hover:bg-slate-50 bg-white'
                  }`}
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <span
                      className={`w-6 h-6 rounded-md flex items-center justify-center font-bold text-xs tabular-nums shrink-0 ${
                        isActive
                          ? 'bg-blue-600 text-white'
                          : isSolved
                          ? 'bg-emerald-100 text-emerald-800'
                          : 'bg-slate-100 text-slate-700'
                      }`}
                    >
                      Q{q.questionNumber}
                    </span>
                    <span className="text-xs font-semibold text-slate-800 truncate hidden sm:inline">
                      Question {q.questionNumber}
                    </span>
                  </div>

                  <span className="shrink-0">
                    {isSolved ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-600" aria-label="Solved" />
                    ) : hasAttempted ? (
                      <AlertCircle className="w-4 h-4 text-amber-600" aria-label="Needs correction" />
                    ) : (
                      <Circle className="w-3.5 h-3.5 text-slate-300" aria-hidden="true" />
                    )}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Active Question Card */}
          <Card padding="md" className="border-slate-200 shadow-2xs space-y-4 min-w-0 max-w-full">
            {/* Compact Question Header */}
            <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-blue-700 bg-blue-50 border border-blue-200/80 px-2 py-0.5 rounded-md tabular-nums">
                  Question {activeDivisionQuestion.questionNumber}
                </span>
                <span className="text-xs text-slate-600">Polynomial Long Division</span>
              </div>

              <div className="flex items-center gap-2 text-xs">
                {activeDivisionQuestion.attemptsCount ? (
                  <span className="text-slate-600 tabular-nums">
                    Attempts: <strong className="text-slate-900">{activeDivisionQuestion.attemptsCount}</strong>
                  </span>
                ) : null}
                {activeDivisionQuestion.isSubmitted && activeDivisionQuestion.isCorrect && (
                  <Badge variant="success" size="sm">
                    <Check className="w-3 h-3" /> Solved
                  </Badge>
                )}
              </div>
            </div>

            {/* Question Statement */}
            <div className="bg-slate-50 px-3.5 py-3 rounded-xl border border-slate-200/90 overflow-x-auto max-w-full">
              <p className="text-sm sm:text-base text-slate-900 font-medium leading-relaxed">
                {activeDivisionQuestion.questionText}
              </p>
            </div>

            {/* Textbook Lowercase Mathematical Parameters: Dividend p(x) & Divisor g(x) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 min-w-0">
              <div className="px-3.5 py-2.5 rounded-xl bg-blue-50/40 border border-blue-100 flex items-center justify-between gap-3 min-w-0 overflow-x-auto max-w-full">
                <span className="text-xs font-semibold text-slate-700 whitespace-nowrap shrink-0">
                  Dividend p({variable}):
                </span>
                <span className="font-mono text-sm sm:text-base font-bold text-blue-900 whitespace-nowrap">
                  {activeDivisionQuestion.dividend}
                </span>
              </div>
              <div className="px-3.5 py-2.5 rounded-xl bg-indigo-50/40 border border-indigo-100 flex items-center justify-between gap-3 min-w-0 overflow-x-auto max-w-full">
                <span className="text-xs font-semibold text-slate-700 whitespace-nowrap shrink-0">
                  Divisor g({variable}):
                </span>
                <span className="font-mono text-sm sm:text-base font-bold text-indigo-900 whitespace-nowrap">
                  {activeDivisionQuestion.divisor}
                </span>
              </div>
            </div>

            {/* Answer Submission Form */}
            <form onSubmit={handleCheckAnswer} className="space-y-3.5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {/* Quotient q(x) Input */}
                <div className="space-y-1.5 min-w-0">
                  <label
                    htmlFor="polynomial-quotient-input"
                    className="text-xs font-bold text-slate-800 flex items-center justify-between gap-2"
                  >
                    <span>Quotient q({variable})</span>
                    {activeDivisionQuestion.isSubmitted && (
                      <span
                        className={`text-[11px] font-semibold whitespace-nowrap ${
                          activeDivisionQuestion.quotientCorrect
                            ? 'text-emerald-700'
                            : 'text-rose-600'
                        }`}
                      >
                        {activeDivisionQuestion.quotientCorrect
                          ? '✓ Correct'
                          : '✕ Needs correction'}
                      </span>
                    )}
                  </label>
                  <input
                    id="polynomial-quotient-input"
                    type="text"
                    value={quotientInput}
                    onChange={(e) => setQuotientInput(e.target.value)}
                    placeholder={quotientPlaceholder}
                    className={`w-full text-sm font-mono px-3 py-2.5 rounded-lg border transition-all focus:outline-hidden ${
                      activeDivisionQuestion.isSubmitted
                        ? activeDivisionQuestion.quotientCorrect
                          ? 'border-emerald-400 bg-emerald-50/30 text-emerald-900 focus:ring-2 focus:ring-emerald-400'
                          : 'border-rose-400 bg-rose-50/30 text-rose-900 focus:ring-2 focus:ring-rose-400'
                        : 'border-slate-300 bg-white text-slate-900 focus:ring-2 focus:ring-blue-500'
                    }`}
                  />
                </div>

                {/* Remainder r(x) Input */}
                <div className="space-y-1.5 min-w-0">
                  <label
                    htmlFor="polynomial-remainder-input"
                    className="text-xs font-bold text-slate-800 flex items-center justify-between gap-2"
                  >
                    <span>Remainder r({variable})</span>
                    {activeDivisionQuestion.isSubmitted && (
                      <span
                        className={`text-[11px] font-semibold whitespace-nowrap ${
                          activeDivisionQuestion.remainderCorrect
                            ? 'text-emerald-700'
                            : 'text-rose-600'
                        }`}
                      >
                        {activeDivisionQuestion.remainderCorrect
                          ? '✓ Correct'
                          : '✕ Needs correction'}
                      </span>
                    )}
                  </label>
                  <input
                    id="polynomial-remainder-input"
                    type="text"
                    value={remainderInput}
                    onChange={(e) => setRemainderInput(e.target.value)}
                    placeholder={remainderPlaceholder}
                    className={`w-full text-sm font-mono px-3 py-2.5 rounded-lg border transition-all focus:outline-hidden ${
                      activeDivisionQuestion.isSubmitted
                        ? activeDivisionQuestion.remainderCorrect
                          ? 'border-emerald-400 bg-emerald-50/30 text-emerald-900 focus:ring-2 focus:ring-emerald-400'
                          : 'border-rose-400 bg-rose-50/30 text-rose-900 focus:ring-2 focus:ring-rose-400'
                        : 'border-slate-300 bg-white text-slate-900 focus:ring-2 focus:ring-blue-500'
                    }`}
                  />
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center justify-between gap-2.5 pt-1">
                <div className="flex flex-wrap items-center gap-2">
                  <Button
                    type="submit"
                    variant="primary"
                    size="md"
                    disabled={!quotientInput.trim() || !remainderInput.trim()}
                    className="shadow-xs whitespace-nowrap"
                  >
                    Check Answer
                  </Button>

                  {activeDivisionQuestion.isSubmitted && (
                    <Button
                      type="button"
                      variant="secondary"
                      size="md"
                      leftIcon={<RotateCcw className="w-4 h-4" />}
                      onClick={handleTryAgain}
                      className="whitespace-nowrap"
                    >
                      Try Again
                    </Button>
                  )}
                </div>

                <Button
                  type="button"
                  variant="outline"
                  size="md"
                  leftIcon={
                    activeDivisionQuestion.solutionRevealed && !activeDivisionQuestion.isSubmitted ? (
                      <EyeOff className="w-4 h-4" />
                    ) : (
                      <Eye className="w-4 h-4" />
                    )
                  }
                  onClick={handleToggleSolution}
                  className="whitespace-nowrap"
                >
                  {activeDivisionQuestion.solutionRevealed && !activeDivisionQuestion.isSubmitted
                    ? 'Hide Solution'
                    : isSolutionVisible
                    ? 'Solution Revealed'
                    : 'Show Solution'}
                </Button>
              </div>
            </form>

            {/* Submission Feedback Banner */}
            {activeDivisionQuestion.isSubmitted && (
              <div>
                {activeDivisionQuestion.isCorrect ? (
                  <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 flex items-start gap-3 text-emerald-900">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                    <div>
                      <h3 className="font-bold text-sm">Correct! Mathematically verified solution.</h3>
                      <p className="text-xs text-emerald-800 mt-0.5">
                        Both quotient q({variable}) and remainder r({variable}) match the textbook long division.
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 flex items-start gap-3 text-rose-900">
                    <AlertCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
                    <div className="space-y-1">
                      <h3 className="font-bold text-sm">Answer needs correction</h3>
                      <ul className="text-xs text-rose-800 space-y-0.5 list-disc pl-4">
                        {!activeDivisionQuestion.quotientCorrect && (
                          <li>
                            <strong>Quotient q({variable}) is incorrect:</strong> Check the leading-term division in the working below.
                          </li>
                        )}
                        {!activeDivisionQuestion.remainderCorrect && (
                          <li>
                            <strong>Remainder r({variable}) is incorrect:</strong> Check the final subtraction step below.
                          </li>
                        )}
                      </ul>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Verified Textbook Long-Division Solution & All Calculation Steps (Overflow-Safe) */}
            {isSolutionVisible && (
              <div className="space-y-4 pt-4 border-t border-slate-200 min-w-0 max-w-full">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <BookOpen className="w-4 h-4 text-blue-600 shrink-0" />
                    <h3 className="text-sm font-bold text-slate-900 tracking-tight">
                      Step-by-Step Solution
                    </h3>
                  </div>
                  <span className="text-xs font-medium text-slate-600">
                    Textbook Long-Division Format
                  </span>
                </div>

                {/* Overflow-safe Monospaced Textbook Long Division Block */}
                <div className="w-full max-w-full overflow-x-auto rounded-xl bg-slate-950 text-slate-100 border border-slate-800 p-4 sm:p-6 shadow-xs">
                  <pre className="font-mono text-xs sm:text-sm leading-relaxed tracking-wide text-emerald-300 whitespace-pre select-all w-max min-w-full">
                    {activeDivisionQuestion.textbookWorking}
                  </pre>
                </div>

                {/* Verified Answer Summary */}
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex flex-wrap items-center justify-between gap-2.5 text-xs sm:text-sm overflow-x-auto max-w-full">
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="font-semibold text-slate-600 whitespace-nowrap">
                      Quotient q({variable}):
                    </span>
                    <span className="font-mono font-bold text-blue-700 bg-white px-2.5 py-0.5 rounded border border-slate-300 whitespace-nowrap">
                      {activeDivisionQuestion.expectedQuotient}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="font-semibold text-slate-600 whitespace-nowrap">
                      Remainder r({variable}):
                    </span>
                    <span className="font-mono font-bold text-emerald-700 bg-white px-2.5 py-0.5 rounded border border-slate-300 whitespace-nowrap">
                      {activeDivisionQuestion.expectedRemainder}
                    </span>
                  </div>
                </div>

                {/* Explanatory Calculation Steps (Expanded & Overflow-Safe) */}
                <div className="space-y-2 min-w-0 max-w-full">
                  <h4 className="text-xs font-bold text-slate-700">
                    Calculation Steps
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2 min-w-0">
                    {activeDivisionQuestion.steps.map((step) => (
                      <div
                        key={step.stepNumber}
                        className="p-2.5 rounded-lg bg-slate-50 border border-slate-200 flex items-center gap-2.5 text-xs min-w-0 max-w-full overflow-x-auto"
                      >
                        <span className="w-5 h-5 rounded bg-white border border-slate-300 text-slate-700 font-bold flex items-center justify-center shrink-0 font-mono tabular-nums text-[11px]">
                          {step.stepNumber}
                        </span>
                        <span className="font-mono font-semibold text-slate-800 whitespace-nowrap">
                          {step.calculation}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Question Pagination Footer */}
            <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
              <Button
                type="button"
                variant="ghost"
                size="sm"
                leftIcon={<ChevronLeft className="w-4 h-4" />}
                disabled={activeQuestionIndex === 0}
                onClick={() => setActiveQuestionIndex((prev) => Math.max(0, prev - 1))}
                className="whitespace-nowrap"
              >
                Previous
              </Button>

              <span className="text-xs font-semibold text-slate-600 tabular-nums whitespace-nowrap">
                Question {activeQuestionIndex + 1} of {questions.length}
              </span>

              <Button
                type="button"
                variant="ghost"
                size="sm"
                rightIcon={<ChevronRight className="w-4 h-4" />}
                disabled={activeQuestionIndex === questions.length - 1}
                onClick={() =>
                  setActiveQuestionIndex((prev) => Math.min(questions.length - 1, prev + 1))
                }
                className="whitespace-nowrap"
              >
                Next
              </Button>
            </div>
          </Card>
        </div>
      ) : (
        <EmptyState
          title={`${exerciseInfo.title} is coming soon`}
          description="Questions and worked solutions for this exercise are being prepared. Return to Polynomials Overview to study Exercise 1."
          icon={<Calculator className="w-6 h-6 text-blue-600" />}
          actionLabel="Back to Polynomials"
          onAction={() => setSelectedTopic(null)}
        />
      )}
    </div>
  );
};
