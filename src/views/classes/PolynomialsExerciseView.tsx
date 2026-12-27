/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useMemo } from 'react';
import { Topic, Chapter } from '../../types/academic';
import { useClassesState } from './ClassesStateContext';
import { useUserPreferences } from '../../context/UserPreferencesContext';
import { isExerciseContentReady } from '../../utils/contentReadiness';
import {
  POLYNOMIALS_EXERCISES,
  InteractiveExerciseQuestion,
  getPolynomialsQuestions,
  submitExerciseAttempt,
  resetExerciseAttempt,
  revealExerciseSolution,
  hideExerciseSolution,
} from '../../data/cgbseClass10MathPolynomialsData';
import { ExerciseAttemptInput } from '../../utils/mathEquivalence';
import { loadChapterModule } from '../../data/chapters/registry';
import { ExercisesChapterModule } from '../../data/chapters/types';
import {
  getModuleExerciseQuestions,
  submitModuleExerciseAttempt,
  resetModuleExerciseAttempt,
  revealModuleExerciseSolution,
  hideModuleExerciseSolution,
} from '../../utils/exerciseStorage';
import { migrateLegacyArithmeticProgEx2Storage } from '../../utils/homeProgress';
import { StudyHeaderStrip } from './StudyHeaderStrip';
import { ExerciseQuestionRenderer } from './ExerciseQuestionRenderer';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { EmptyState } from '../../components/ui/EmptyState';
import {
  AlertCircle,
  Calculator,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Circle,
  Loader2,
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
  const { board } = useUserPreferences();

  const isPolynomialsChapter = chapter.id === 'cgbse-g10-math-c1';

  const [exerciseModule, setExerciseModule] = useState<ExercisesChapterModule | null>(null);
  const [moduleLoading, setModuleLoading] = useState<boolean>(!isPolynomialsChapter);
  const [questions, setQuestions] = useState<InteractiveExerciseQuestion[]>([]);
  const [activeQuestionIndex, setActiveQuestionIndex] = useState<number>(0);

  useEffect(() => {
    if (isPolynomialsChapter) {
      setExerciseModule(null);
      setModuleLoading(false);
      const loaded = getPolynomialsQuestions(topic.id) as InteractiveExerciseQuestion[];
      setQuestions(loaded);
      setActiveQuestionIndex(0);
      return;
    }

    let active = true;
    const loadModuleAndQuestions = async () => {
      setModuleLoading(true);
      try {
        const mod = await loadChapterModule(chapter.id, board);
        if (!active) return;
        if (mod && mod.mode === 'exercises') {
          setExerciseModule(mod);
          if (chapter.id === 'cgbse-g10-math-c4') {
            migrateLegacyArithmeticProgEx2Storage();
          }
          const baseQuestions = mod.verifiedQuestionsByExerciseId[topic.id] ?? [];
          const loaded = mod.storageKeyPrefix
            ? getModuleExerciseQuestions(mod.storageKeyPrefix, topic.id, baseQuestions)
            : baseQuestions;
          setQuestions(loaded);
        } else {
          setExerciseModule(null);
          setQuestions([]);
        }
      } catch (err) {
        console.error('Failed to load exercise module', err);
        if (active) {
          setExerciseModule(null);
          setQuestions([]);
        }
      } finally {
        if (active) {
          setModuleLoading(false);
          setActiveQuestionIndex(0);
        }
      }
    };
    loadModuleAndQuestions();
    return () => {
      active = false;
    };
  }, [chapter.id, board, topic.id, isPolynomialsChapter]);

  const exercisesList = useMemo(() => {
    if (isPolynomialsChapter) {
      return POLYNOMIALS_EXERCISES.map((ex) => ({
        id: ex.id,
        exerciseNumber: ex.exerciseNumber,
        title: ex.title,
        description: ex.description,
        questionCount: getPolynomialsQuestions(ex.id).length,
      }));
    }
    return (exerciseModule?.exercises ?? []).map((ex) => ({
      id: ex.id,
      exerciseNumber: ex.exerciseNumber,
      title: ex.title,
      description: ex.description,
      questionCount: ex.questionCount,
    }));
  }, [isPolynomialsChapter, exerciseModule]);

  const isInteractiveReady = isExerciseContentReady(topic.id, board) && questions.length > 0;

  const activeQuestion = useMemo(() => {
    if (!isInteractiveReady || questions.length === 0) return null;
    return questions[activeQuestionIndex] || null;
  }, [isInteractiveReady, questions, activeQuestionIndex]);

  const exerciseInfo = useMemo(() => {
    return (
      exercisesList.find((e) => e.id === topic.id) || {
        id: topic.id,
        exerciseNumber: topic.order,
        title: topic.name,
        description: topic.description,
        questionCount: questions.length,
      }
    );
  }, [exercisesList, topic, questions.length]);

  const headerSubtitle =
    topic.id === 'cgbse-g10-math-c1-ex1'
      ? 'Polynomial Division'
      : topic.id === 'cgbse-g10-math-c1-ex2'
      ? 'Remainder & Factor Theorem'
      : topic.id === 'cgbse-g10-math-c1-ex3'
      ? 'Factorisation'
      : topic.id === 'cgbse-g10-math-c1-ex4'
      ? 'Zeros & Coefficients'
      : topic.id === 'cgbse-g10-math-c2-ex1'
      ? 'Forming Equations & Graphical Solutions'
      : topic.id === 'cgbse-g10-math-c2-ex2'
      ? 'Algebraic Methods & Word Problems'
      : topic.id === 'cgbse-g10-math-c2-ex3'
      ? 'Conditions for Solvability'
      : topic.id === 'cgbse-g10-math-c3-ex1'
      ? 'Identifying Quadratic Equations'
      : topic.id === 'cgbse-g10-math-c3-ex2'
      ? 'Roots & Factorisation'
      : topic.id === 'cgbse-g10-math-c3-ex3'
      ? 'Completing the Square & Word Problems'
      : topic.id === 'cgbse-g10-math-c3-ex4'
      ? 'Discriminant & Quadratic Formula'
      : topic.id === 'cgbse-g10-math-c3-ex5'
      ? 'Sum, Product & Forming Equations'
      : topic.id === 'cgbse-g10-math-c4-ex1'
      ? 'AP Basics & nth Term'
      : topic.id === 'cgbse-g10-math-c4-ex2'
      ? 'Arithmetic Mean'
      : topic.id === 'cgbse-g10-math-c4-ex3'
      ? 'Sum of n Terms & Word Problems'
      : topic.id === 'cgbse-g10-math-c5-ex1'
      ? 'Ratios, Rates & Work Efficiency'
      : topic.id === 'cgbse-g10-math-c5-ex2'
      ? 'Ratios, Shares & Mixtures'
      : topic.id === 'cgbse-g10-math-c5-ex3'
      ? 'Proportion, Direct & Inverse Variation'
      : topic.id === 'cgbse-g10-math-c6-ex1'
      ? 'Cartesian Plane, Quadrants & Coordinates'
      : topic.id === 'cgbse-g10-math-c6-ex2'
      ? 'Distance Formula & Equidistant Points'
      : topic.id === 'cgbse-g10-math-c6-ex3'
      ? 'Slope & Equation of a Straight Line'
      : topic.id === 'cgbse-g10-math-c7-ex1'
      ? 'Linear & Non-Linear Graphs'
      : topic.id === 'cgbse-g10-math-c8-ex1'
      ? 'Recurring & Fixed Deposits'
      : topic.id === 'cgbse-g10-math-c8-ex2'
      ? 'Income Tax & Rebates'
      : topic.id === 'cgbse-g10-math-c9-ex1'
      ? 'Trigonometric Identities'
      : topic.id === 'cgbse-g10-math-c9-ex2'
      ? 'Trigonometric Equations'
      : topic.id === 'cgbse-g10-math-c9-ex3'
      ? 'Complementary Angles'
      : topic.id === 'cgbse-g10-math-c10-ex1'
      ? 'Angles of Elevation & Depression'
      : topic.id === 'cgbse-g10-math-c11-ex1'
      ? 'Scale Factor & Map Scaling'
      : topic.id === 'cgbse-g10-math-c11-ex2'
      ? 'Basic Proportionality Theorem (BPT)'
      : topic.id === 'cgbse-g10-math-c11-ex3'
      ? 'Similar Polygons & Corresponding Parts'
      : topic.id === 'cgbse-g10-math-c11-ex4'
      ? 'Similarity of Triangles & Areas'
      : topic.id === 'cgbse-g10-math-c11-ex5'
      ? 'Criteria, Pythagoras & Applications'
      : topic.id === 'cgbse-g10-math-c12-ex1'
      ? 'Chords & Perpendicular from Centre'
      : topic.id === 'cgbse-g10-math-c12-ex2'
      ? 'Equal Chords & Distance from Centre'
      : topic.id === 'cgbse-g10-math-c12-ex3'
      ? 'Angles Subtended by Arcs & Chords'
      : topic.id === 'cgbse-g10-math-c12-ex4'
      ? 'Cyclic Quadrilaterals'
      : topic.id === 'cgbse-g10-math-c12-ex5'
      ? 'Tangents to a Circle'
      : topic.id === 'cgbse-g10-math-c13-ex1'
      ? 'Segments, Angles & Triangles'
      : topic.id === 'cgbse-g10-math-c13-ex2'
      ? 'Similar Triangles (Scale Factor)'
      : topic.id === 'cgbse-g10-math-c13-ex3'
      ? 'Perpendiculars, Quadrilaterals & Circles'
      : topic.id === 'cgbse-g10-math-c14-ex1'
      ? 'Statements, Axioms & Definitions'
      : topic.id === 'cgbse-g10-math-c14-ex2'
      ? 'Implications, Counterexamples & Negations'
      : topic.id === 'cgbse-g10-math-c14-ex3'
      ? 'Deductive Proofs & Algebraic Identities'
      : topic.id === 'cgbse-g10-math-c15-ex1'
      ? 'Diagonals of Cube & Cuboid'
      : topic.id === 'cgbse-g10-math-c15-ex2'
      ? 'Surface Area & Volume of Cylinders'
      : topic.id === 'cgbse-g10-math-c15-ex3'
      ? 'Surface Area & Volume of Cones'
      : topic.id === 'cgbse-g10-math-c15-ex4'
      ? 'Surface Area & Volume of Spheres'
      : topic.id === 'cgbse-g10-math-c15-ex5'
      ? 'Combination of Solids'
      : topic.id === 'cgbse-g10-math-c16-ex1'
      ? 'Mean, Median & Mode of Ungrouped Data'
      : topic.id === 'cgbse-g10-math-c16-ex2'
      ? 'Mean, Median & Mode of Grouped Data'
      : null;

  const solvedCount = useMemo(() => {
    if (!isInteractiveReady) return 0;
    return questions.filter((q) => Boolean(q.isSubmitted && q.isCorrect)).length;
  }, [isInteractiveReady, questions]);

  const progressPercent =
    questions.length > 0 ? Math.round((solvedCount / questions.length) * 100) : 0;

  const handleSubmitAttempt = (attempt: ExerciseAttemptInput) => {
    if (!activeQuestion) return;
    if (isPolynomialsChapter) {
      setQuestions(submitExerciseAttempt(topic.id, activeQuestion.id, attempt));
      return;
    }
    if (exerciseModule?.storageKeyPrefix) {
      const baseQuestions = exerciseModule.verifiedQuestionsByExerciseId[topic.id] ?? [];
      setQuestions(
        submitModuleExerciseAttempt(
          exerciseModule.storageKeyPrefix,
          topic.id,
          baseQuestions,
          activeQuestion.id,
          attempt
        )
      );
    }
  };

  const handleResetAttempt = () => {
    if (!activeQuestion) return;
    if (isPolynomialsChapter) {
      setQuestions(resetExerciseAttempt(topic.id, activeQuestion.id));
      return;
    }
    if (exerciseModule?.storageKeyPrefix) {
      const baseQuestions = exerciseModule.verifiedQuestionsByExerciseId[topic.id] ?? [];
      setQuestions(
        resetModuleExerciseAttempt(
          exerciseModule.storageKeyPrefix,
          topic.id,
          baseQuestions,
          activeQuestion.id
        )
      );
    }
  };

  const handleToggleSolution = () => {
    if (!activeQuestion) return;
    if (isPolynomialsChapter) {
      if (activeQuestion.solutionRevealed && !activeQuestion.isSubmitted) {
        setQuestions(hideExerciseSolution(topic.id, activeQuestion.id));
      } else {
        setQuestions(revealExerciseSolution(topic.id, activeQuestion.id));
      }
      return;
    }
    if (exerciseModule?.storageKeyPrefix) {
      const baseQuestions = exerciseModule.verifiedQuestionsByExerciseId[topic.id] ?? [];
      if (activeQuestion.solutionRevealed && !activeQuestion.isSubmitted) {
        setQuestions(
          hideModuleExerciseSolution(
            exerciseModule.storageKeyPrefix,
            topic.id,
            baseQuestions,
            activeQuestion.id
          )
        );
      } else {
        setQuestions(
          revealModuleExerciseSolution(
            exerciseModule.storageKeyPrefix,
            topic.id,
            baseQuestions,
            activeQuestion.id
          )
        );
      }
    }
  };

  const handleSwitchExercise = (ex: (typeof exercisesList)[0]) => {
    if (!isExerciseContentReady(ex.id, board)) return;
    if (ex.questionCount === 0) return;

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

  const useCompactGrid = questions.length > 4;

  return (
    <div className="space-y-3.5 pb-10 min-w-0 max-w-full">
      <StudyHeaderStrip
        backLabel={`Back to ${chapter.name}`}
        onBack={() => setSelectedTopic(null)}
        title={headerSubtitle ? `${exerciseInfo.title}: ${headerSubtitle}` : exerciseInfo.title}
        statusSlot={
          isInteractiveReady && questions.length > 0 ? (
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

      <div
        className="flex items-center gap-1.5 overflow-x-auto pb-0.5 max-w-full"
        aria-label="Chapter exercises"
      >
        {exercisesList.map((ex) => {
          const isActive = ex.id === topic.id;
          const exQuestionCount = ex.questionCount;
          const isReady = isExerciseContentReady(ex.id, board) && exQuestionCount > 0;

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

      {moduleLoading ? (
        <div className="flex justify-center items-center py-16">
          <Loader2 className="w-7 h-7 animate-spin text-blue-600" />
        </div>
      ) : isInteractiveReady && activeQuestion ? (
        <div className="space-y-3.5 min-w-0 max-w-full">
          {useCompactGrid ? (
            <div
              className={
                questions.length > 18
                  ? 'grid grid-cols-4 sm:grid-cols-7 md:grid-cols-10 gap-1.5'
                  : questions.length > 12
                  ? 'grid grid-cols-4 sm:grid-cols-6 md:grid-cols-9 gap-1.5'
                  : questions.length === 10
                  ? 'grid grid-cols-5 sm:grid-cols-10 gap-1.5'
                  : questions.length === 9
                  ? 'grid grid-cols-5 sm:grid-cols-9 gap-1.5'
                  : 'grid grid-cols-6 sm:grid-cols-12 gap-1.5'
              }
              role="tablist"
              aria-label="Exercise questions"
            >
              {questions.map((q, idx) => {
                const isActive = idx === activeQuestionIndex;
                const isSolved = Boolean(q.isSubmitted && q.isCorrect);
                const hasAttempted = Boolean(q.isSubmitted && !q.isCorrect);
                const displayLabel = q.shortLabel || `Q${q.questionNumber}`;

                return (
                  <button
                    key={q.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`Question ${q.shortLabel || q.questionNumber}${isSolved ? ', solved' : hasAttempted ? ', needs correction' : ''}`}
                    onClick={() => setActiveQuestionIndex(idx)}
                    className={`relative h-9 rounded-lg border flex items-center justify-center gap-1 px-1 text-xs font-bold tabular-nums transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                      isActive
                        ? 'border-blue-600 bg-blue-600 text-white shadow-2xs'
                        : isSolved
                        ? 'border-emerald-300 bg-emerald-50 text-emerald-800 hover:bg-emerald-100/80'
                        : hasAttempted
                        ? 'border-amber-300 bg-amber-50 text-amber-900 hover:bg-amber-100/80'
                        : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50'
                    }`}
                  >
                    <span className="whitespace-nowrap">{displayLabel}</span>
                    {isSolved && (
                      <CheckCircle2
                        className={`w-3 h-3 shrink-0 ${isActive ? 'text-emerald-200' : 'text-emerald-600'}`}
                        aria-hidden="true"
                      />
                    )}
                    {hasAttempted && !isSolved && (
                      <AlertCircle
                        className={`w-3 h-3 shrink-0 ${isActive ? 'text-amber-200' : 'text-amber-600'}`}
                        aria-hidden="true"
                      />
                    )}
                  </button>
                );
              })}
            </div>
          ) : (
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
          )}

          <Card padding="md" className="border-slate-200 shadow-2xs space-y-4 min-w-0 max-w-full">
            <ExerciseQuestionRenderer
              question={activeQuestion}
              onSubmitAttempt={handleSubmitAttempt}
              onResetAttempt={handleResetAttempt}
              onToggleSolution={handleToggleSolution}
            />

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
          description="Questions and worked solutions for this exercise are being prepared. Return to Chapter Overview to study available exercises."
          icon={<Calculator className="w-6 h-6 text-blue-600" />}
          actionLabel={`Back to ${chapter.name}`}
          onAction={() => setSelectedTopic(null)}
        />
      )}
    </div>
  );
};
