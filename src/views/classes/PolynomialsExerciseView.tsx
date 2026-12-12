/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useMemo } from 'react';
import { Topic, Chapter } from '../../types/academic';
import { useClassesState } from './ClassesStateContext';
import {
  POLYNOMIALS_EXERCISES,
  PolynomialQuestion,
  PolynomialDivisionQuestion,
  getPolynomialsQuestions,
  submitDivisionAttempt,
  resetDivisionAttempt,
  revealDivisionSolution,
  hideDivisionSolution,
  addQuestionsBatch,
  updatePolynomialQuestion,
  togglePolynomialQuestionStatus,
  removeQuestionsBatch,
} from '../../data/cgbseClass10MathPolynomialsData';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { EmptyState } from '../../components/ui/EmptyState';
import {
  ArrowLeft,
  ArrowRight,
  Plus,
  CheckCircle2,
  Eye,
  EyeOff,
  RotateCcw,
  Calculator,
  Layers,
  ChevronRight,
  ChevronLeft,
  BookOpen,
  Check,
  AlertCircle,
  Trash2,
  Pencil,
  Circle,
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

  // Questions for current exercise
  const [questions, setQuestions] = useState<(PolynomialQuestion | PolynomialDivisionQuestion)[]>([]);

  // Exercise 1 specific states
  const [activeQuestionIndex, setActiveQuestionIndex] = useState<number>(0);
  const [quotientInput, setQuotientInput] = useState<string>('');
  const [remainderInput, setRemainderInput] = useState<string>('');

  // Exercises 2-4 generic states
  const [editingQuestionId, setEditingQuestionId] = useState<string | null>(null);
  const [editingText, setEditingText] = useState('');
  const [editingNotes, setEditingNotes] = useState('');
  const [batchFormOpen, setBatchFormOpen] = useState(false);
  const [customBatchTexts, setCustomBatchTexts] = useState<[string, string, string]>(['', '', '']);

  // Load questions when topic changes
  useEffect(() => {
    const loaded = getPolynomialsQuestions(topic.id);
    setQuestions(loaded);
    setActiveQuestionIndex(0);
    setEditingQuestionId(null);
    setBatchFormOpen(false);
    setCustomBatchTexts(['', '', '']);
  }, [topic.id]);

  // Current active question for Exercise 1
  const activeDivisionQuestion = useMemo(() => {
    if (!isExercise1 || questions.length === 0) return null;
    return (questions[activeQuestionIndex] as PolynomialDivisionQuestion) || null;
  }, [isExercise1, questions, activeQuestionIndex]);

  // Sync inputs when active question changes in Exercise 1
  useEffect(() => {
    if (activeDivisionQuestion) {
      setQuotientInput(activeDivisionQuestion.userQuotient || '');
      setRemainderInput(activeDivisionQuestion.userRemainder || '');
    }
  }, [activeDivisionQuestion?.id]);

  // Exercise info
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

  // Prev / Next exercise navigation
  const currentExIdx = POLYNOMIALS_EXERCISES.findIndex((e) => e.id === topic.id);
  const prevExercise = currentExIdx > 0 ? POLYNOMIALS_EXERCISES[currentExIdx - 1] : null;
  const nextExercise =
    currentExIdx >= 0 && currentExIdx < POLYNOMIALS_EXERCISES.length - 1
      ? POLYNOMIALS_EXERCISES[currentExIdx + 1]
      : null;

  // Exercise 1: solved count (only count actually submitted and correct)
  const ex1SolvedCount = useMemo(() => {
    if (!isExercise1) return 0;
    return (questions as PolynomialDivisionQuestion[]).filter((q) => q.isSubmitted && q.isCorrect).length;
  }, [isExercise1, questions]);

  // Is solution visible for current active question
  const isSolutionVisible = useMemo(() => {
    if (!activeDivisionQuestion) return false;
    return Boolean(activeDivisionQuestion.isSubmitted || activeDivisionQuestion.solutionRevealed);
  }, [activeDivisionQuestion]);

  // Handle Check Answer submission in Exercise 1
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

  // Handle Try Again in Exercise 1 (hides solution, resets inputs and feedback)
  const handleTryAgain = () => {
    if (!activeDivisionQuestion) return;
    const updated = resetDivisionAttempt(topic.id, activeDivisionQuestion.id);
    setQuestions(updated);
    setQuotientInput('');
    setRemainderInput('');
  };

  // Handle Toggle Solution in Exercise 1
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

  // Generic batch handlers (Exercises 2-4)
  const handleAddBatch = () => {
    const updated = addQuestionsBatch(topic.id);
    setQuestions(updated);
  };

  const handleAddCustomBatch = (e: React.FormEvent) => {
    e.preventDefault();
    const updated = addQuestionsBatch(topic.id, customBatchTexts);
    setQuestions(updated);
    setCustomBatchTexts(['', '', '']);
    setBatchFormOpen(false);
  };

  const handleToggleGenericCompleted = (questionId: string) => {
    const updated = togglePolynomialQuestionStatus(topic.id, questionId);
    setQuestions(updated);
  };

  const handleStartEdit = (q: PolynomialQuestion) => {
    setEditingQuestionId(q.id);
    setEditingText(q.questionText);
    setEditingNotes(q.notes || '');
  };

  const handleSaveEdit = (questionId: string) => {
    const updated = updatePolynomialQuestion(topic.id, questionId, editingText, editingNotes);
    setQuestions(updated);
    setEditingQuestionId(null);
  };

  const handleRemoveBatch = (batchNumber: number) => {
    const updated = removeQuestionsBatch(topic.id, batchNumber);
    setQuestions(updated);
  };

  // Switch exercise topic
  const handleSwitchExercise = (ex: (typeof POLYNOMIALS_EXERCISES)[0]) => {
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

  return (
    <div className="space-y-6 pb-12">
      {/* Top Navigation & Breadcrumbs return button */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <button
          onClick={() => setSelectedTopic(null)}
          className="inline-flex items-center gap-2 text-xs font-semibold text-slate-600 hover:text-blue-600 transition-colors w-fit group"
        >
          <div className="w-6 h-6 rounded-md bg-slate-100 group-hover:bg-blue-50 border border-slate-200 group-hover:border-blue-200 flex items-center justify-center transition-colors">
            <ArrowLeft className="w-3.5 h-3.5 group-hover:text-blue-600" />
          </div>
          <span>Back to Polynomials Overview</span>
        </button>

        {/* Exercise Quick Switcher Bar */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0">
          {POLYNOMIALS_EXERCISES.map((ex) => {
            const isActive = ex.id === topic.id;
            const exQuestions = getPolynomialsQuestions(ex.id);
            return (
              <button
                key={ex.id}
                onClick={() => handleSwitchExercise(ex)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all shrink-0 flex items-center gap-1.5 ${
                  isActive
                    ? 'bg-blue-600 text-white shadow-xs'
                    : 'bg-white hover:bg-slate-100 text-slate-700 border border-slate-200'
                }`}
              >
                <span>{ex.title}</span>
                <span
                  className={`text-[10px] px-1.5 py-0.2 rounded font-mono ${
                    isActive ? 'bg-blue-700 text-blue-100' : 'bg-slate-100 text-slate-600'
                  }`}
                >
                  {exQuestions.length} Qs
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Exercise Banner */}
      <Card padding="lg" className="border-slate-200 bg-linear-to-r from-blue-50/50 via-white to-slate-50/40">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="brand" size="sm">
                CGBSE Class 10 Mathematics
              </Badge>
              <Badge variant="neutral" size="sm">
                Chapter 1: Polynomials
              </Badge>
              <Badge variant="neutral" size="sm">
                {exerciseInfo.title}
              </Badge>
              {isExercise1 && (
                <Badge variant="brand" size="sm" className="bg-indigo-50 text-indigo-700 border-indigo-200">
                  Batch 1: Questions 1–3
                </Badge>
              )}
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              {exerciseInfo.title}: Step-by-step Polynomial Division
            </h1>
            <p className="text-sm text-slate-600 max-w-2xl">
              {exerciseInfo.description}
            </p>
          </div>

          {/* Progress Overview */}
          <div className="flex items-center gap-3 bg-white px-4 py-2.5 rounded-xl border border-slate-200 shadow-2xs shrink-0">
            <div>
              <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider block">
                Total Questions
              </span>
              <span className="text-lg font-bold text-slate-900">
                {questions.length} <span className="text-xs font-normal text-slate-500">({isExercise1 ? 'Batch 1' : `${Math.ceil(questions.length / 3)} batches`})</span>
              </span>
            </div>
            <div className="h-8 w-px bg-slate-200 mx-1" />
            <div>
              <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider block">
                Solved
              </span>
              <span className="text-lg font-bold text-emerald-600">
                {isExercise1 ? ex1SolvedCount : questions.filter((q) => q.completed).length}/{questions.length}
              </span>
            </div>
          </div>
        </div>
      </Card>

      {/* ========================================================================= */}
      {/* EXERCISE 1: VERIFIED QUESTIONS 1-3 POLYNOMIAL DIVISION WORKFLOW           */}
      {/* ========================================================================= */}
      {isExercise1 && activeDivisionQuestion && (
        <div className="space-y-6">
          {/* Question Stepper Tabs & Progress Indicator */}
          <div className="bg-white p-3 rounded-xl border border-slate-200 shadow-2xs space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-slate-900 tracking-tight">
                  Exercise 1 Questions:
                </span>
                <span className="text-xs text-slate-500">
                  (Batch 1: Q1–Q3)
                </span>
              </div>

              {/* Progress Summary Pill */}
              <div className="flex items-center gap-2 text-xs">
                <span className="text-slate-500">Progress:</span>
                <span className="font-bold text-slate-900">{ex1SolvedCount} of 3 Solved</span>
                <div className="w-24 bg-slate-200 rounded-full h-2 overflow-hidden">
                  <div
                    className="bg-emerald-500 h-2 rounded-full transition-all duration-300"
                    style={{ width: `${(ex1SolvedCount / 3) * 100}%` }}
                  />
                </div>
              </div>
            </div>

            {/* Q1, Q2, Q3 Navigation Tabs */}
            <div className="grid grid-cols-3 gap-2">
              {(questions as PolynomialDivisionQuestion[]).map((q, idx) => {
                const isActive = idx === activeQuestionIndex;
                const isSolved = q.isSubmitted && q.isCorrect;
                const hasAttempted = q.isSubmitted && !q.isCorrect;

                return (
                  <button
                    key={q.id}
                    onClick={() => setActiveQuestionIndex(idx)}
                    className={`flex items-center justify-between px-3 py-2.5 rounded-lg border text-left transition-all ${
                      isActive
                        ? 'border-blue-600 bg-blue-50/50 shadow-2xs ring-1 ring-blue-600'
                        : 'border-slate-200 hover:border-slate-300 hover:bg-slate-50 bg-white'
                    }`}
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <div
                        className={`w-6 h-6 rounded-md flex items-center justify-center font-bold text-xs shrink-0 ${
                          isActive
                            ? 'bg-blue-600 text-white'
                            : isSolved
                            ? 'bg-emerald-100 text-emerald-800'
                            : 'bg-slate-100 text-slate-600'
                        }`}
                      >
                        Q{q.questionNumber}
                      </div>
                      <span className="text-xs font-semibold text-slate-800 truncate hidden sm:inline">
                        Question {q.questionNumber}
                      </span>
                    </div>

                    <div className="shrink-0">
                      {isSolved ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                      ) : hasAttempted ? (
                        <span className="w-2 h-2 rounded-full bg-amber-500 block" title="Needs correction" />
                      ) : (
                        <Circle className="w-3.5 h-3.5 text-slate-300" />
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active Question Main Card */}
          <Card padding="lg" className="border-slate-200 shadow-sm space-y-6">
            {/* Question Header & Parameters */}
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <div className="flex items-center gap-2">
                  <Badge variant="brand" size="sm">
                    Question {activeDivisionQuestion.questionNumber}
                  </Badge>
                  <span className="text-xs text-slate-500">
                    Step-by-step Polynomial Long Division
                  </span>
                </div>

                <div className="flex items-center gap-2 text-xs">
                  {activeDivisionQuestion.attemptsCount ? (
                    <span className="text-slate-500">
                      Attempts: <strong>{activeDivisionQuestion.attemptsCount}</strong>
                    </span>
                  ) : null}
                  {activeDivisionQuestion.isSubmitted && activeDivisionQuestion.isCorrect && (
                    <Badge variant="success" size="sm">
                      <Check className="w-3 h-3 mr-1" /> Solved
                    </Badge>
                  )}
                </div>
              </div>

              {/* Question Statement */}
              <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
                <p className="text-base text-slate-900 font-medium leading-relaxed">
                  {activeDivisionQuestion.questionText}
                </p>
              </div>

              {/* Mathematical Parameters: Dividend & Divisor */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="p-3.5 rounded-xl bg-blue-50/40 border border-blue-100 flex items-center justify-between">
                  <span className="text-xs font-semibold text-slate-600 uppercase tracking-wider">
                    Dividend P({activeDivisionQuestion.variable}):
                  </span>
                  <span className="font-mono text-base font-bold text-blue-900">
                    {activeDivisionQuestion.dividend}
                  </span>
                </div>
                <div className="p-3.5 rounded-xl bg-indigo-50/40 border border-indigo-100 flex items-center justify-between">
                  <span className="text-xs font-semibold text-slate-600 uppercase tracking-wider">
                    Divisor g({activeDivisionQuestion.variable}):
                  </span>
                  <span className="font-mono text-base font-bold text-indigo-900">
                    {activeDivisionQuestion.divisor}
                  </span>
                </div>
              </div>
            </div>

            {/* Answer Submission Form */}
            <form onSubmit={handleCheckAnswer} className="space-y-4 pt-2">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Quotient Input */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-800 flex items-center justify-between">
                    <span>Quotient q({activeDivisionQuestion.variable}):</span>
                    {activeDivisionQuestion.isSubmitted && (
                      <span
                        className={`text-[11px] font-semibold ${
                          activeDivisionQuestion.quotientCorrect ? 'text-emerald-600' : 'text-rose-600'
                        }`}
                      >
                        {activeDivisionQuestion.quotientCorrect ? '✓ Correct' : '✕ Needs correction'}
                      </span>
                    )}
                  </label>
                  <input
                    type="text"
                    value={quotientInput}
                    onChange={(e) => setQuotientInput(e.target.value)}
                    placeholder={
                      activeDivisionQuestion.variable === 'y'
                        ? 'Enter quotient in terms of y'
                        : 'Enter quotient in terms of x'
                    }
                    className={`w-full text-sm font-mono px-3.5 py-2.5 rounded-lg border transition-all focus:outline-hidden ${
                      activeDivisionQuestion.isSubmitted
                        ? activeDivisionQuestion.quotientCorrect
                          ? 'border-emerald-400 bg-emerald-50/30 text-emerald-900 focus:ring-2 focus:ring-emerald-400'
                          : 'border-rose-400 bg-rose-50/30 text-rose-900 focus:ring-2 focus:ring-rose-400'
                        : 'border-slate-300 bg-white text-slate-900 focus:ring-2 focus:ring-blue-500'
                    }`}
                  />
                  <p className="text-[11px] text-slate-500">
                    Enter the calculated quotient polynomial.
                  </p>
                </div>

                {/* Remainder Input */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-800 flex items-center justify-between">
                    <span>Remainder r({activeDivisionQuestion.variable}):</span>
                    {activeDivisionQuestion.isSubmitted && (
                      <span
                        className={`text-[11px] font-semibold ${
                          activeDivisionQuestion.remainderCorrect ? 'text-emerald-600' : 'text-rose-600'
                        }`}
                      >
                        {activeDivisionQuestion.remainderCorrect ? '✓ Correct' : '✕ Needs correction'}
                      </span>
                    )}
                  </label>
                  <input
                    type="text"
                    value={remainderInput}
                    onChange={(e) => setRemainderInput(e.target.value)}
                    placeholder="Enter remainder (e.g. integer or polynomial)"
                    className={`w-full text-sm font-mono px-3.5 py-2.5 rounded-lg border transition-all focus:outline-hidden ${
                      activeDivisionQuestion.isSubmitted
                        ? activeDivisionQuestion.remainderCorrect
                          ? 'border-emerald-400 bg-emerald-50/30 text-emerald-900 focus:ring-2 focus:ring-emerald-400'
                          : 'border-rose-400 bg-rose-50/30 text-rose-900 focus:ring-2 focus:ring-rose-400'
                        : 'border-slate-300 bg-white text-slate-900 focus:ring-2 focus:ring-blue-500'
                    }`}
                  />
                  <p className="text-[11px] text-slate-500">
                    Enter the numerical or polynomial remainder.
                  </p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                <div className="flex items-center gap-2">
                  <Button
                    type="submit"
                    variant="primary"
                    size="md"
                    disabled={!quotientInput.trim() || !remainderInput.trim()}
                    className="shadow-sm"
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
                >
                  {activeDivisionQuestion.solutionRevealed && !activeDivisionQuestion.isSubmitted
                    ? 'Hide Solution'
                    : isSolutionVisible
                    ? 'Solution Revealed'
                    : 'Show Solution'}
                </Button>
              </div>
            </form>

            {/* Submission Feedback Banner (shown ONLY after submission) */}
            {activeDivisionQuestion.isSubmitted && (
              <div>
                {activeDivisionQuestion.isCorrect ? (
                  <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 flex items-start gap-3 text-emerald-900">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-bold text-sm">Correct! Mathematically verified solution.</h4>
                      <p className="text-xs text-emerald-700 mt-0.5">
                        Both the quotient and remainder match the verified textbook long division calculation.
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="p-4 rounded-xl bg-rose-50 border border-rose-200 flex items-start gap-3 text-rose-900">
                    <AlertCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
                    <div className="space-y-1">
                      <h4 className="font-bold text-sm">Answer requires correction:</h4>
                      <ul className="text-xs text-rose-700 space-y-0.5 list-disc pl-4">
                        {!activeDivisionQuestion.quotientCorrect && (
                          <li>
                            <strong>Quotient is incorrect:</strong> Follow the step-by-step division of highest-degree terms below.
                          </li>
                        )}
                        {!activeDivisionQuestion.remainderCorrect && (
                          <li>
                            <strong>Remainder is incorrect:</strong> Review the final subtraction step to find the residue.
                          </li>
                        )}
                      </ul>
                      <p className="text-[11px] text-rose-600 pt-1">
                        Review the verified textbook long-division working below and click &quot;Try Again&quot; to re-attempt.
                      </p>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* ========================================================================= */}
            {/* TEXTBOOK-STYLE LONG DIVISION SOLUTION (HIDDEN BEFORE SUBMISSION / EXPLICIT REVEAL) */}
            {/* ========================================================================= */}
            {isSolutionVisible && (
              <div className="space-y-6 pt-4 border-t border-slate-200">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <BookOpen className="w-4 h-4 text-blue-600" />
                    <h3 className="text-sm font-bold text-slate-900 tracking-tight">
                      Textbook Long-Division Layout & Verified Working
                    </h3>
                  </div>

                  <Badge variant="brand" size="sm">
                    CGBSE Class 10 Format
                  </Badge>
                </div>

                {/* Authentic Textbook Long Division Working Container */}
                <div className="p-5 sm:p-7 bg-slate-950 text-slate-100 rounded-xl border border-slate-800 shadow-md overflow-x-auto">
                  <div className="min-w-fit">
                    <pre className="font-mono text-sm sm:text-base leading-relaxed tracking-wider text-emerald-300 whitespace-pre select-all">
                      {activeDivisionQuestion.textbookWorking}
                    </pre>
                  </div>
                </div>

                {/* Final Verified Answer Banner */}
                <div className="p-3.5 rounded-xl bg-slate-100 border border-slate-200 flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm">
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-slate-600">Verified Quotient:</span>
                    <span className="font-mono font-bold text-blue-700 bg-white px-2.5 py-1 rounded border border-slate-300">
                      {activeDivisionQuestion.expectedQuotient}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-slate-600">Verified Remainder:</span>
                    <span className="font-mono font-bold text-emerald-700 bg-white px-2.5 py-1 rounded border border-slate-300">
                      {activeDivisionQuestion.expectedRemainder}
                    </span>
                  </div>
                </div>

                {/* Explanatory Calculation Steps */}
                <div className="space-y-2 pt-1">
                  <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                    Explanatory Calculation Steps:
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                    {activeDivisionQuestion.steps.map((step) => (
                      <div
                        key={step.stepNumber}
                        className="p-3 rounded-lg bg-slate-50 border border-slate-200 flex items-start gap-2.5 text-xs"
                      >
                        <span className="w-5 h-5 rounded bg-white border border-slate-300 text-slate-700 font-bold flex items-center justify-center shrink-0 font-mono text-[11px]">
                          {step.stepNumber}
                        </span>
                        <span className="font-mono font-semibold text-slate-800 self-center">
                          {step.calculation}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Question Navigation Footer (Previous Q / Next Q) */}
            <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
              <Button
                variant="ghost"
                size="sm"
                leftIcon={<ChevronLeft className="w-4 h-4" />}
                disabled={activeQuestionIndex === 0}
                onClick={() => setActiveQuestionIndex((prev) => Math.max(0, prev - 1))}
              >
                Previous Question
              </Button>

              <span className="text-xs font-semibold text-slate-600">
                Question {activeQuestionIndex + 1} of 3
              </span>

              <Button
                variant="ghost"
                size="sm"
                rightIcon={<ChevronRight className="w-4 h-4" />}
                disabled={activeQuestionIndex === questions.length - 1}
                onClick={() => setActiveQuestionIndex((prev) => Math.min(questions.length - 1, prev + 1))}
              >
                Next Question
              </Button>
            </div>
          </Card>
        </div>
      )}

      {/* ========================================================================= */}
      {/* EXERCISES 2-4: GENERIC BATCH-OF-THREE WORKFLOW (PRESERVED UNCHANGED)       */}
      {/* ========================================================================= */}
      {!isExercise1 && (
        <div className="space-y-6">
          {/* Batch Addition Controls */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-slate-100/70 p-3 rounded-xl border border-slate-200/80">
            <div className="flex items-center gap-2 text-xs text-slate-700">
              <Layers className="w-4 h-4 text-blue-600 shrink-0" />
              <span>
                Incremental Batch Support: <strong>Adds questions in sets of 3</strong> (e.g. Q{questions.length + 1}–Q{questions.length + 3}).
              </span>
            </div>

            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setBatchFormOpen(!batchFormOpen)}
                className="text-xs"
              >
                {batchFormOpen ? 'Cancel Custom Entry' : 'Enter 3 Questions (Custom Input)'}
              </Button>
              <Button
                variant="secondary"
                size="sm"
                leftIcon={<Plus className="w-3.5 h-3.5" />}
                onClick={handleAddBatch}
                className="text-xs"
              >
                + Add Batch of 3
              </Button>
            </div>
          </div>

          {/* Collapsible Custom Batch Form */}
          {batchFormOpen && (
            <Card padding="md" className="border-blue-200 bg-blue-50/30 space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-sm font-bold text-slate-900">
                    Enter Next Batch of 3 Questions (Q{questions.length + 1} – Q{questions.length + 3})
                  </h3>
                  <p className="text-xs text-slate-600">
                    Paste or type the exact text from the CGBSE Class 10 Mathematics textbook.
                  </p>
                </div>
                <Badge variant="brand" size="sm">
                  Batch {Math.floor(questions.length / 3) + 1}
                </Badge>
              </div>

              <form onSubmit={handleAddCustomBatch} className="space-y-3">
                {[0, 1, 2].map((idx) => {
                  const qNum = questions.length + idx + 1;
                  return (
                    <div key={idx} className="space-y-1">
                      <label className="text-xs font-semibold text-slate-700">
                        Question {qNum} Statement:
                      </label>
                      <input
                        type="text"
                        value={customBatchTexts[idx]}
                        onChange={(e) => {
                          const next = [...customBatchTexts] as [string, string, string];
                          next[idx] = e.target.value;
                          setCustomBatchTexts(next);
                        }}
                        placeholder={`e.g. Find whether the given polynomial is divisible by...`}
                        className="w-full text-xs px-3 py-2 bg-white rounded-lg border border-slate-300 focus:outline-hidden focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      />
                    </div>
                  );
                })}

                <div className="flex items-center justify-end gap-2 pt-2">
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => setBatchFormOpen(false)}
                  >
                    Cancel
                  </Button>
                  <Button type="submit" variant="primary" size="sm">
                    Save & Add 3 Questions
                  </Button>
                </div>
              </form>
            </Card>
          )}

          {/* Questions Listing */}
          {questions.length === 0 ? (
            <EmptyState
              title={`No questions added yet for ${exerciseInfo.title}`}
              description="This exercise is configured to receive questions incrementally in batches of three. Click below to add the first batch of 3 questions."
              icon={<Calculator className="w-8 h-8 text-blue-600" />}
              actionLabel="Add Initial Batch (3 Questions)"
              onAction={handleAddBatch}
            />
          ) : (
            <div className="space-y-6">
              {/* Group questions by batch number */}
              {Array.from(
                questions.reduce((acc, q) => {
                  const b = q.batchNumber || 1;
                  if (!acc.has(b)) acc.set(b, []);
                  acc.get(b)!.push(q);
                  return acc;
                }, new Map<number, PolynomialQuestion[]>())
              ).map(([batchNum, batchQuestions]) => {
                const startNum = batchQuestions[0]?.questionNumber || 1;
                const endNum = batchQuestions[batchQuestions.length - 1]?.questionNumber || 3;
                const isBatchComplete = batchQuestions.every((q) => q.completed);

                return (
                  <div key={batchNum} className="space-y-3">
                    <div className="flex items-center justify-between border-b border-slate-200 pb-2">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-slate-900 tracking-tight">
                          Batch {batchNum}
                        </span>
                        <span className="text-xs text-slate-500">
                          (Questions {startNum}–{endNum})
                        </span>
                        {isBatchComplete && (
                          <Badge variant="success" size="sm">
                            All Solved
                          </Badge>
                        )}
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => handleRemoveBatch(batchNum)}
                          className="text-[11px] font-medium text-rose-600 hover:text-rose-700 hover:underline flex items-center gap-1 transition-colors"
                          title="Remove this batch of 3 questions"
                        >
                          <Trash2 className="w-3 h-3" />
                          <span>Remove Batch</span>
                        </button>
                      </div>
                    </div>

                    <div className="space-y-3">
                      {batchQuestions.map((q) => {
                        const isEditing = editingQuestionId === q.id;

                        return (
                          <Card
                            key={q.id}
                            padding="md"
                            className={`transition-all border ${
                              q.completed
                                ? 'bg-emerald-50/20 border-emerald-200'
                                : 'border-slate-200 hover:border-slate-300'
                            }`}
                          >
                            <div className="flex items-start justify-between gap-4">
                              <div className="flex items-start gap-3 flex-1 min-w-0">
                                <button
                                  onClick={() => handleToggleGenericCompleted(q.id)}
                                  className="mt-0.5 text-slate-400 hover:text-emerald-600 transition-colors shrink-0"
                                  title={q.completed ? 'Mark as unsolved' : 'Mark as solved'}
                                >
                                  {q.completed ? (
                                    <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                                  ) : (
                                    <Circle className="w-5 h-5 text-slate-300 hover:text-slate-500" />
                                  )}
                                </button>

                                <div className="flex-1 min-w-0 space-y-2">
                                  <div className="flex items-center gap-2">
                                    <span className="font-bold text-sm text-slate-900">
                                      Question {q.questionNumber}
                                    </span>
                                    <Badge variant={q.completed ? 'success' : 'neutral'} size="sm">
                                      {q.completed ? 'Solved' : 'Pending'}
                                    </Badge>
                                  </div>

                                  {isEditing ? (
                                    <div className="space-y-2 pt-1">
                                      <div>
                                        <label className="text-[11px] font-semibold text-slate-600 block mb-1">
                                          Question Statement:
                                        </label>
                                        <textarea
                                          rows={2}
                                          value={editingText}
                                          onChange={(e) => setEditingText(e.target.value)}
                                          placeholder="Paste or enter the question statement from textbook..."
                                          className="w-full text-xs p-2.5 bg-white rounded-lg border border-slate-300 focus:outline-hidden focus:ring-2 focus:ring-blue-500"
                                        />
                                      </div>
                                      <div>
                                        <label className="text-[11px] font-semibold text-slate-600 block mb-1">
                                          Solution Working Notes (Optional):
                                        </label>
                                        <textarea
                                          rows={2}
                                          value={editingNotes}
                                          onChange={(e) => setEditingNotes(e.target.value)}
                                          placeholder="Add your working steps or formula references..."
                                          className="w-full text-xs p-2.5 bg-white rounded-lg border border-slate-300 focus:outline-hidden focus:ring-2 focus:ring-blue-500 font-mono"
                                        />
                                      </div>
                                      <div className="flex items-center gap-2">
                                        <Button
                                          size="sm"
                                          variant="primary"
                                          onClick={() => handleSaveEdit(q.id)}
                                          className="text-xs"
                                        >
                                          Save Question
                                        </Button>
                                        <Button
                                          size="sm"
                                          variant="ghost"
                                          onClick={() => setEditingQuestionId(null)}
                                          className="text-xs"
                                        >
                                          Cancel
                                        </Button>
                                      </div>
                                    </div>
                                  ) : (
                                    <div className="space-y-1.5">
                                      {q.questionText ? (
                                        <p className="text-sm text-slate-800 leading-relaxed font-medium">
                                          {q.questionText}
                                        </p>
                                      ) : (
                                        <p className="text-xs text-slate-400 italic">
                                          Question statement empty. Click edit to enter question text from CGBSE textbook.
                                        </p>
                                      )}

                                      {q.notes && (
                                        <div className="mt-2 p-2.5 rounded-lg bg-slate-50 border border-slate-200 text-xs text-slate-700 space-y-1">
                                          <span className="font-semibold text-slate-600 block text-[10px] uppercase tracking-wider">
                                            Working Notes:
                                          </span>
                                          <pre className="font-mono whitespace-pre-wrap">{q.notes}</pre>
                                        </div>
                                      )}
                                    </div>
                                  )}
                                </div>
                              </div>

                              {!isEditing && (
                                <button
                                  onClick={() => handleStartEdit(q)}
                                  className="text-slate-400 hover:text-blue-600 p-1 rounded hover:bg-slate-100 transition-colors shrink-0"
                                  title="Edit question text"
                                >
                                  <Pencil className="w-4 h-4" />
                                </button>
                              )}
                            </div>
                          </Card>
                        );
                      })}
                    </div>
                  </div>
                );
              })}

              {/* Bottom Action: Add Next Batch of 3 */}
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-4 rounded-xl bg-slate-50 border border-slate-200">
                <div>
                  <h4 className="text-xs font-bold text-slate-900">
                    Ready for more questions in {exerciseInfo.title}?
                  </h4>
                  <p className="text-xs text-slate-500">
                    Add the next batch of three questions (Questions {questions.length + 1}–{questions.length + 3}).
                  </p>
                </div>
                <Button
                  variant="primary"
                  size="sm"
                  leftIcon={<Plus className="w-4 h-4" />}
                  onClick={handleAddBatch}
                >
                  Add Next 3 Questions
                </Button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Prev / Next Exercise Pagination Footer */}
      <div className="pt-6 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          {prevExercise && (
            <Button
              variant="ghost"
              leftIcon={<ArrowLeft className="w-4 h-4" />}
              onClick={() => handleSwitchExercise(prevExercise)}
            >
              Previous: {prevExercise.title}
            </Button>
          )}
        </div>

        <button
          onClick={() => setSelectedTopic(null)}
          className="text-xs font-semibold text-slate-600 hover:text-blue-600 transition-colors"
        >
          View All 4 Exercises
        </button>

        <div>
          {nextExercise && (
            <Button
              variant="ghost"
              rightIcon={<ArrowRight className="w-4 h-4" />}
              onClick={() => handleSwitchExercise(nextExercise)}
            >
              Next: {nextExercise.title}
            </Button>
          )}
        </div>
      </div>
    </div>
  );
};
