/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import {
  GivenValueItem,
  InteractiveExerciseQuestion,
} from '../../data/cgbseClass10MathPolynomialsData';
import { ExerciseAttemptInput } from '../../utils/mathEquivalence';
import { CoordinateGraphSvg } from './CoordinateGraphSvg';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import {
  AlertCircle,
  BookOpen,
  Check,
  CheckCircle2,
  Eye,
  EyeOff,
  Info,
  RotateCcw,
  ShieldCheck,
} from 'lucide-react';

interface ExerciseQuestionRendererProps {
  question: InteractiveExerciseQuestion;
  onSubmitAttempt: (attempt: ExerciseAttemptInput) => void;
  onResetAttempt: () => void;
  onToggleSolution: () => void;
}

const QUESTION_TYPE_LABELS: Record<InteractiveExerciseQuestion['questionType'], string> = {
  division: 'Polynomial Long Division',
  expression: 'Algebraic Expression',
  'dual-input': 'Zeros & Coefficients',
  'prove-division': 'Division Verification Proof',
  'verify-boolean': 'Factor & Remainder Check',
  mcq: 'Multiple Choice',
};

const GIVEN_TONE_CLASSES: Record<
  NonNullable<GivenValueItem['tone']>,
  { box: string; value: string }
> = {
  blue: {
    box: 'bg-blue-50/45 border-blue-100',
    value: 'text-blue-900',
  },
  indigo: {
    box: 'bg-indigo-50/45 border-indigo-100',
    value: 'text-indigo-900',
  },
  emerald: {
    box: 'bg-emerald-50/45 border-emerald-100',
    value: 'text-emerald-900',
  },
  amber: {
    box: 'bg-amber-50/50 border-amber-100',
    value: 'text-amber-900',
  },
};

const LineSegmentMidpointDiagram: React.FC = () => (
  <div className="rounded-xl bg-white border border-slate-200/90 px-3 py-3 sm:px-5 sm:py-3.5 overflow-x-auto max-w-full">
    <svg
      viewBox="0 0 420 96"
      className="w-full max-w-md mx-auto h-auto block"
      role="img"
      aria-label="Line segment AB divided into two equal halves AC and CB at midpoint C"
    >
      <path
        d="M 40 30 L 40 20 L 380 20 L 380 30"
        fill="none"
        stroke="#2563eb"
        strokeWidth="1.5"
        strokeDasharray="4 3"
      />
      <rect x="164" y="6" width="92" height="22" rx="6" fill="#eff6ff" stroke="#bfdbfe" />
      <text
        x="210"
        y="21"
        textAnchor="middle"
        fill="#1e40af"
        fontSize="12"
        fontWeight="700"
        fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
      >
        28x units
      </text>
      <line x1="40" y1="54" x2="380" y2="54" stroke="#0f172a" strokeWidth="2.5" strokeLinecap="round" />
      <line x1="125" y1="48" x2="125" y2="60" stroke="#059669" strokeWidth="2" strokeLinecap="round" />
      <line x1="295" y1="48" x2="295" y2="60" stroke="#059669" strokeWidth="2" strokeLinecap="round" />
      <circle cx="40" cy="54" r="5" fill="#1d4ed8" />
      <circle cx="210" cy="54" r="5" fill="#059669" />
      <circle cx="380" cy="54" r="5" fill="#1d4ed8" />
      <text x="40" y="77" textAnchor="middle" fill="#0f172a" fontSize="13" fontWeight="700">
        A
      </text>
      <text x="210" y="77" textAnchor="middle" fill="#047857" fontSize="12" fontWeight="700">
        C (midpoint)
      </text>
      <text x="380" y="77" textAnchor="middle" fill="#0f172a" fontSize="13" fontWeight="700">
        B
      </text>
      <text
        x="125"
        y="43"
        textAnchor="middle"
        fill="#475569"
        fontSize="11"
        fontWeight="600"
        fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
      >
        AC = ?
      </text>
      <text
        x="295"
        y="43"
        textAnchor="middle"
        fill="#475569"
        fontSize="11"
        fontWeight="600"
        fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
      >
        CB = ?
      </text>
    </svg>
  </div>
);

export const ExerciseQuestionRenderer: React.FC<ExerciseQuestionRendererProps> = ({
  question,
  onSubmitAttempt,
  onResetAttempt,
  onToggleSolution,
}) => {
  const [quotientInput, setQuotientInput] = useState<string>('');
  const [remainderInput, setRemainderInput] = useState<string>('');
  const [expressionInput, setExpressionInput] = useState<string>('');
  const [valueAInput, setValueAInput] = useState<string>('');
  const [valueBInput, setValueBInput] = useState<string>('');
  const [booleanChoice, setBooleanChoice] = useState<'yes' | 'no' | null>(null);
  const [mcqChoice, setMcqChoice] = useState<string | null>(null);

  useEffect(() => {
    switch (question.questionType) {
      case 'division':
      case 'prove-division':
        setQuotientInput(question.userQuotient || '');
        setRemainderInput(question.userRemainder || '');
        break;
      case 'expression':
        setExpressionInput(question.userAnswer || '');
        break;
      case 'dual-input':
        setValueAInput(question.userValueA || '');
        setValueBInput(question.userValueB || '');
        break;
      case 'verify-boolean':
        setBooleanChoice(question.userChoice ?? null);
        setRemainderInput(question.userRemainder || '');
        break;
      case 'mcq':
        setMcqChoice(question.selectedOptionId ?? null);
        break;
    }
  }, [question.id, question.isSubmitted]);

  const isSolutionVisible = Boolean(question.isSubmitted || question.solutionRevealed);

  const canSubmit = (() => {
    switch (question.questionType) {
      case 'division':
      case 'prove-division':
        return Boolean(quotientInput.trim() && remainderInput.trim());
      case 'expression':
        return Boolean(expressionInput.trim());
      case 'dual-input':
        return Boolean(valueAInput.trim() && valueBInput.trim());
      case 'verify-boolean':
        return Boolean(booleanChoice && remainderInput.trim());
      case 'mcq':
        return Boolean(mcqChoice);
    }
  })();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!canSubmit) return;

    switch (question.questionType) {
      case 'division':
        onSubmitAttempt({
          questionType: 'division',
          quotient: quotientInput.trim(),
          remainder: remainderInput.trim(),
        });
        break;
      case 'prove-division':
        onSubmitAttempt({
          questionType: 'prove-division',
          quotient: quotientInput.trim(),
          remainder: remainderInput.trim(),
        });
        break;
      case 'expression':
        onSubmitAttempt({
          questionType: 'expression',
          answer: expressionInput.trim(),
        });
        break;
      case 'dual-input':
        onSubmitAttempt({
          questionType: 'dual-input',
          valueA: valueAInput.trim(),
          valueB: valueBInput.trim(),
        });
        break;
      case 'verify-boolean':
        onSubmitAttempt({
          questionType: 'verify-boolean',
          choice: booleanChoice,
          remainder: remainderInput.trim(),
        });
        break;
      case 'mcq':
        onSubmitAttempt({
          questionType: 'mcq',
          selectedOptionId: mcqChoice,
        });
        break;
    }
  };

  const handleReset = () => {
    setQuotientInput('');
    setRemainderInput('');
    setExpressionInput('');
    setValueAInput('');
    setValueBInput('');
    setBooleanChoice(null);
    setMcqChoice(null);
    onResetAttempt();
  };

  const getInputBorderClass = (isFieldSubmitted: boolean, isFieldCorrect: boolean | undefined) => {
    if (!isFieldSubmitted) {
      return 'border-slate-300 bg-white text-slate-900 focus:ring-2 focus:ring-blue-500';
    }
    return isFieldCorrect
      ? 'border-emerald-400 bg-emerald-50/30 text-emerald-900 focus:ring-2 focus:ring-emerald-400'
      : 'border-rose-400 bg-rose-50/30 text-rose-900 focus:ring-2 focus:ring-rose-400';
  };

  const varLabel =
    question.questionType === 'division' || question.questionType === 'prove-division'
      ? question.variableLabel || question.variable
      : question.questionType === 'verify-boolean'
      ? question.variable
      : 'x';

  return (
    <div className="space-y-4 min-w-0 max-w-full">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-slate-100">
        <div className="flex flex-wrap items-center gap-2 min-w-0">
          <span className="text-xs font-bold text-blue-700 bg-blue-50 border border-blue-200/80 px-2 py-0.5 rounded-md tabular-nums shrink-0">
            Question {question.shortLabel || question.questionNumber}
          </span>
          <span className="text-xs text-slate-600 font-medium">
            {question.questionType === 'dual-input'
              ? question.fieldA.mode === 'equation'
                ? 'Forming Linear Equations'
                : question.graphData
                ? 'Graphical Solution'
                : question.exerciseId.startsWith('cgbse-g10-math-c2-')
                ? 'System of Linear Equations'
                : question.unorderedPair
                ? 'Roots of Quadratic Equation'
                : QUESTION_TYPE_LABELS[question.questionType]
              : QUESTION_TYPE_LABELS[question.questionType]}
          </span>
        </div>

        <div className="flex items-center gap-2 text-xs">
          {question.attemptsCount ? (
            <span className="text-slate-600 tabular-nums">
              Attempts: <strong className="text-slate-900">{question.attemptsCount}</strong>
            </span>
          ) : null}
          {question.isSubmitted && question.isCorrect && (
            <Badge variant="success" size="sm">
              <Check className="w-3 h-3" /> Solved
            </Badge>
          )}
        </div>
      </div>

      <div className="bg-slate-50 px-3.5 py-3 rounded-xl border border-slate-200/90 overflow-x-auto max-w-full">
        <p className="text-sm sm:text-base text-slate-900 font-medium leading-relaxed">
          {question.questionText}
        </p>
      </div>

      {question.graphData && <CoordinateGraphSvg data={question.graphData} />}

      {question.questionType === 'division' && question.standardFormNote && (
        <div className="px-3.5 py-2.5 rounded-xl bg-amber-50/70 border border-amber-200/80 flex items-start gap-2.5 text-xs text-amber-950 overflow-x-auto max-w-full">
          <Info className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
          <p className="leading-relaxed">{question.standardFormNote}</p>
        </div>
      )}

      {question.questionType === 'prove-division' && (
        <div className="px-3.5 py-2.5 rounded-xl bg-blue-50/60 border border-blue-200/80 flex items-start gap-2.5 text-xs text-blue-950 overflow-x-auto max-w-full">
          <ShieldCheck className="w-4 h-4 text-blue-700 shrink-0 mt-0.5" />
          <p className="leading-relaxed font-medium">{question.proofGoal}</p>
        </div>
      )}

      {(question.questionType === 'division' ||
        question.questionType === 'prove-division' ||
        question.questionType === 'verify-boolean') && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 min-w-0">
          <div className="px-3.5 py-2.5 rounded-xl bg-blue-50/40 border border-blue-100 flex items-center justify-between gap-3 min-w-0 overflow-x-auto max-w-full">
            <span className="text-xs font-semibold text-slate-700 whitespace-nowrap shrink-0">
              Dividend p({varLabel}):
            </span>
            <span className="font-mono text-sm sm:text-base font-bold text-blue-900 whitespace-nowrap">
              {question.dividend}
            </span>
          </div>
          <div className="px-3.5 py-2.5 rounded-xl bg-indigo-50/40 border border-indigo-100 flex items-center justify-between gap-3 min-w-0 overflow-x-auto max-w-full">
            <span className="text-xs font-semibold text-slate-700 whitespace-nowrap shrink-0">
              Divisor g({varLabel}):
            </span>
            <span className="font-mono text-sm sm:text-base font-bold text-indigo-900 whitespace-nowrap">
              {question.divisor}
            </span>
          </div>
        </div>
      )}

      {(question.questionType === 'expression' || question.questionType === 'dual-input') && (
        <>
          <div
            className={`grid grid-cols-1 gap-2.5 min-w-0 ${
              question.givenItems.length >= 3
                ? 'sm:grid-cols-3'
                : question.givenItems.length === 2
                ? 'sm:grid-cols-2'
                : ''
            }`}
          >
            {question.givenItems.map((item) => {
              const tone = GIVEN_TONE_CLASSES[item.tone || 'blue'];
              return (
                <div
                  key={item.label}
                  className={`px-3.5 py-2.5 rounded-xl border flex items-center justify-between gap-3 min-w-0 overflow-x-auto max-w-full ${tone.box}`}
                >
                  <span className="text-xs font-semibold text-slate-700 whitespace-nowrap shrink-0">
                    {item.label}:
                  </span>
                  <span className={`font-mono text-sm font-bold whitespace-nowrap ${tone.value}`}>
                    {item.value}
                  </span>
                </div>
              );
            })}
          </div>
          {question.questionType === 'expression' &&
            question.diagram === 'line-segment-midpoint' && <LineSegmentMidpointDiagram />}
        </>
      )}

      <form onSubmit={handleSubmit} className="space-y-3.5">
        {(question.questionType === 'division' || question.questionType === 'prove-division') && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div className="space-y-1.5 min-w-0">
              <label
                htmlFor="polynomial-quotient-input"
                className="text-xs font-bold text-slate-800 flex items-center justify-between gap-2"
              >
                <span>Quotient q({varLabel})</span>
                {question.isSubmitted && (
                  <span
                    className={`text-[11px] font-semibold whitespace-nowrap ${
                      question.quotientCorrect ? 'text-emerald-700' : 'text-rose-600'
                    }`}
                  >
                    {question.quotientCorrect ? '✓ Correct' : '✕ Needs correction'}
                  </span>
                )}
              </label>
              <input
                id="polynomial-quotient-input"
                type="text"
                value={quotientInput}
                onChange={(e) => setQuotientInput(e.target.value)}
                placeholder={
                  question.quotientPlaceholder ||
                  (varLabel === 'y' ? 'e.g., y² + 2y' : 'e.g., x - 2')
                }
                className={`w-full text-sm font-mono px-3 py-2.5 rounded-lg border transition-all focus:outline-hidden ${getInputBorderClass(
                  Boolean(question.isSubmitted),
                  question.quotientCorrect
                )}`}
              />
            </div>

            <div className="space-y-1.5 min-w-0">
              <label
                htmlFor="polynomial-remainder-input"
                className="text-xs font-bold text-slate-800 flex items-center justify-between gap-2"
              >
                <span>Remainder r({varLabel})</span>
                {question.isSubmitted && (
                  <span
                    className={`text-[11px] font-semibold whitespace-nowrap ${
                      question.remainderCorrect ? 'text-emerald-700' : 'text-rose-600'
                    }`}
                  >
                    {question.remainderCorrect ? '✓ Correct' : '✕ Needs correction'}
                  </span>
                )}
              </label>
              <input
                id="polynomial-remainder-input"
                type="text"
                value={remainderInput}
                onChange={(e) => setRemainderInput(e.target.value)}
                placeholder={question.remainderPlaceholder || 'e.g., 3'}
                className={`w-full text-sm font-mono px-3 py-2.5 rounded-lg border transition-all focus:outline-hidden ${getInputBorderClass(
                  Boolean(question.isSubmitted),
                  question.remainderCorrect
                )}`}
              />
            </div>
          </div>
        )}

        {question.questionType === 'expression' && (
          <div className="space-y-1.5 min-w-0">
            <label
              htmlFor="exercise-expression-input"
              className="text-xs font-bold text-slate-800 flex items-center justify-between gap-2"
            >
              <span>{question.answerLabel}</span>
              {question.isSubmitted && (
                <span
                  className={`text-[11px] font-semibold whitespace-nowrap ${
                    question.answerCorrect ? 'text-emerald-700' : 'text-rose-600'
                  }`}
                >
                  {question.answerCorrect ? '✓ Correct' : '✕ Needs correction'}
                </span>
              )}
            </label>
            <div className="flex items-stretch gap-0 min-w-0">
              <input
                id="exercise-expression-input"
                type="text"
                value={expressionInput}
                onChange={(e) => setExpressionInput(e.target.value)}
                placeholder={question.answerPlaceholder}
                className={`w-full min-w-0 text-sm font-mono px-3 py-2.5 border transition-all focus:outline-hidden ${
                  question.unitSuffix ? 'rounded-l-lg border-r-0' : 'rounded-lg'
                } ${getInputBorderClass(Boolean(question.isSubmitted), question.answerCorrect)}`}
              />
              {question.unitSuffix && (
                <span className="inline-flex items-center px-3 text-xs font-semibold text-slate-600 bg-slate-100 border border-slate-300 rounded-r-lg whitespace-nowrap shrink-0">
                  {question.unitSuffix}
                </span>
              )}
            </div>
            {question.inputHint && (
              <p className="text-[11px] text-slate-500">{question.inputHint}</p>
            )}
          </div>
        )}

        {question.questionType === 'dual-input' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div className="space-y-1.5 min-w-0">
              <label
                htmlFor="dual-input-field-a"
                className="text-xs font-bold text-slate-800 flex items-center justify-between gap-2"
              >
                <span>{question.fieldA.label}</span>
                {question.isSubmitted && (
                  <span
                    className={`text-[11px] font-semibold whitespace-nowrap ${
                      question.fieldACorrect ? 'text-emerald-700' : 'text-rose-600'
                    }`}
                  >
                    {question.fieldACorrect ? '✓ Correct' : '✕ Needs correction'}
                  </span>
                )}
              </label>
              <div className="flex items-stretch gap-0 min-w-0">
                <input
                  id="dual-input-field-a"
                  type="text"
                  value={valueAInput}
                  onChange={(e) => setValueAInput(e.target.value)}
                  placeholder={question.fieldA.placeholder}
                  className={`w-full min-w-0 text-sm font-mono px-3 py-2.5 border transition-all focus:outline-hidden ${
                    question.fieldA.unitSuffix ? 'rounded-l-lg border-r-0' : 'rounded-lg'
                  } ${getInputBorderClass(Boolean(question.isSubmitted), question.fieldACorrect)}`}
                />
                {question.fieldA.unitSuffix && (
                  <span className="inline-flex items-center px-3 text-xs font-semibold text-slate-600 bg-slate-100 border border-slate-300 rounded-r-lg whitespace-nowrap shrink-0">
                    {question.fieldA.unitSuffix}
                  </span>
                )}
              </div>
              {question.fieldA.hint && (
                <p className="text-[11px] text-slate-500">{question.fieldA.hint}</p>
              )}
            </div>

            <div className="space-y-1.5 min-w-0">
              <label
                htmlFor="dual-input-field-b"
                className="text-xs font-bold text-slate-800 flex items-center justify-between gap-2"
              >
                <span>{question.fieldB.label}</span>
                {question.isSubmitted && (
                  <span
                    className={`text-[11px] font-semibold whitespace-nowrap ${
                      question.fieldBCorrect ? 'text-emerald-700' : 'text-rose-600'
                    }`}
                  >
                    {question.fieldBCorrect ? '✓ Correct' : '✕ Needs correction'}
                  </span>
                )}
              </label>
              <div className="flex items-stretch gap-0 min-w-0">
                <input
                  id="dual-input-field-b"
                  type="text"
                  value={valueBInput}
                  onChange={(e) => setValueBInput(e.target.value)}
                  placeholder={question.fieldB.placeholder}
                  className={`w-full min-w-0 text-sm font-mono px-3 py-2.5 border transition-all focus:outline-hidden ${
                    question.fieldB.unitSuffix ? 'rounded-l-lg border-r-0' : 'rounded-lg'
                  } ${getInputBorderClass(Boolean(question.isSubmitted), question.fieldBCorrect)}`}
                />
                {question.fieldB.unitSuffix && (
                  <span className="inline-flex items-center px-3 text-xs font-semibold text-slate-600 bg-slate-100 border border-slate-300 rounded-r-lg whitespace-nowrap shrink-0">
                    {question.fieldB.unitSuffix}
                  </span>
                )}
              </div>
              {question.fieldB.hint && (
                <p className="text-[11px] text-slate-500">{question.fieldB.hint}</p>
              )}
            </div>
          </div>
        )}

        {question.questionType === 'verify-boolean' && (
          <div className="space-y-3.5">
            <div className="space-y-2">
              <div className="text-xs font-bold text-slate-800 flex items-center justify-between gap-2">
                <span>{question.booleanPrompt}</span>
                {question.isSubmitted && (
                  <span
                    className={`text-[11px] font-semibold whitespace-nowrap ${
                      question.choiceCorrect ? 'text-emerald-700' : 'text-rose-600'
                    }`}
                  >
                    {question.choiceCorrect ? '✓ Correct' : '✕ Needs correction'}
                  </span>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {(['yes', 'no'] as const).map((choiceKey) => {
                  const isSelected = booleanChoice === choiceKey;
                  const label = choiceKey === 'yes' ? question.yesLabel : question.noLabel;
                  const isChoiceCheckedCorrect =
                    question.isSubmitted && isSelected && question.choiceCorrect;
                  const isChoiceCheckedWrong =
                    question.isSubmitted && isSelected && !question.choiceCorrect;

                  return (
                    <button
                      key={choiceKey}
                      type="button"
                      aria-pressed={isSelected}
                      onClick={() => setBooleanChoice(choiceKey)}
                      className={`px-3.5 py-2.5 rounded-xl border text-left transition-all cursor-pointer flex items-center gap-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                        isChoiceCheckedCorrect
                          ? 'border-emerald-500 bg-emerald-50/70 text-emerald-950 ring-1 ring-emerald-500'
                          : isChoiceCheckedWrong
                          ? 'border-rose-500 bg-rose-50/70 text-rose-950 ring-1 ring-rose-500'
                          : isSelected
                          ? 'border-blue-600 bg-blue-50/70 text-blue-950 ring-1 ring-blue-600'
                          : 'border-slate-200 bg-white text-slate-800 hover:border-slate-300 hover:bg-slate-50'
                      }`}
                    >
                      <span
                        className={`w-5 h-5 rounded-full border flex items-center justify-center shrink-0 text-[11px] font-bold ${
                          isSelected
                            ? isChoiceCheckedCorrect
                              ? 'border-emerald-600 bg-emerald-600 text-white'
                              : isChoiceCheckedWrong
                              ? 'border-rose-600 bg-rose-600 text-white'
                              : 'border-blue-600 bg-blue-600 text-white'
                            : 'border-slate-300 bg-white text-slate-500'
                        }`}
                      >
                        {isSelected ? <Check className="w-3 h-3" /> : choiceKey === 'yes' ? 'Y' : 'N'}
                      </span>
                      <span className="text-xs sm:text-sm font-semibold">{label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-1.5 min-w-0 sm:max-w-xs">
              <label
                htmlFor="verify-boolean-remainder-input"
                className="text-xs font-bold text-slate-800 flex items-center justify-between gap-2"
              >
                <span>Remainder r({question.variable})</span>
                {question.isSubmitted && (
                  <span
                    className={`text-[11px] font-semibold whitespace-nowrap ${
                      question.remainderCorrect ? 'text-emerald-700' : 'text-rose-600'
                    }`}
                  >
                    {question.remainderCorrect ? '✓ Correct' : '✕ Needs correction'}
                  </span>
                )}
              </label>
              <input
                id="verify-boolean-remainder-input"
                type="text"
                value={remainderInput}
                onChange={(e) => setRemainderInput(e.target.value)}
                placeholder={question.remainderPlaceholder || 'e.g., -3'}
                className={`w-full text-sm font-mono px-3 py-2.5 rounded-lg border transition-all focus:outline-hidden ${getInputBorderClass(
                  Boolean(question.isSubmitted),
                  question.remainderCorrect
                )}`}
              />
            </div>
          </div>
        )}

        {question.questionType === 'mcq' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {question.options.map((opt) => {
              const isSelected = mcqChoice === opt.id;
              const isOptionCorrect = question.isSubmitted && opt.id === question.correctOptionId;
              const isOptionWrongSelected =
                question.isSubmitted && isSelected && opt.id !== question.correctOptionId;

              return (
                <button
                  key={opt.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setMcqChoice(opt.id)}
                  className={`px-3.5 py-2.5 rounded-xl border text-left transition-all cursor-pointer flex items-center gap-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                    isOptionCorrect
                      ? 'border-emerald-500 bg-emerald-50/70 text-emerald-950 ring-1 ring-emerald-500'
                      : isOptionWrongSelected
                      ? 'border-rose-500 bg-rose-50/70 text-rose-950 ring-1 ring-rose-500'
                      : isSelected
                      ? 'border-blue-600 bg-blue-50/70 text-blue-950 ring-1 ring-blue-600'
                      : 'border-slate-200 bg-white text-slate-800 hover:border-slate-300 hover:bg-slate-50'
                  }`}
                >
                  <span
                    className={`w-6 h-6 rounded-md flex items-center justify-center shrink-0 text-xs font-bold font-mono ${
                      isOptionCorrect
                        ? 'bg-emerald-600 text-white'
                        : isOptionWrongSelected
                        ? 'bg-rose-600 text-white'
                        : isSelected
                        ? 'bg-blue-600 text-white'
                        : 'bg-slate-100 text-slate-700'
                    }`}
                  >
                    {opt.label}
                  </span>
                  <span className="text-xs sm:text-sm font-medium">{opt.text}</span>
                </button>
              );
            })}
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-2.5 pt-1">
          <div className="flex flex-wrap items-center gap-2">
            <Button
              type="submit"
              variant="primary"
              size="md"
              disabled={!canSubmit}
              className="shadow-xs whitespace-nowrap"
            >
              Check Answer
            </Button>

            {question.isSubmitted && (
              <Button
                type="button"
                variant="secondary"
                size="md"
                leftIcon={<RotateCcw className="w-4 h-4" />}
                onClick={handleReset}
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
              question.solutionRevealed && !question.isSubmitted ? (
                <EyeOff className="w-4 h-4" />
              ) : (
                <Eye className="w-4 h-4" />
              )
            }
            onClick={onToggleSolution}
            className="whitespace-nowrap"
          >
            {question.solutionRevealed && !question.isSubmitted
              ? 'Hide Solution'
              : isSolutionVisible
              ? 'Solution Revealed'
              : 'Show Solution'}
          </Button>
        </div>
      </form>

      {question.isSubmitted && (
        <div>
          {question.isCorrect ? (
            <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 flex items-start gap-3 text-emerald-900">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
              <div>
                <h3 className="font-bold text-sm">Correct! Mathematically verified solution.</h3>
                <p className="text-xs text-emerald-800 mt-0.5">
                  {question.questionType === 'division' &&
                    `Both quotient q(${varLabel}) and remainder r(${varLabel}) match the textbook long division.`}
                  {question.questionType === 'prove-division' &&
                    `Quotient q(${varLabel}) and Remainder r(${varLabel}) = 0 verified — proof complete.`}
                  {question.questionType === 'expression' &&
                    `${question.answerLabel} matches the verified algebraic expression.`}
                  {question.questionType === 'dual-input' &&
                    `Both ${question.fieldA.label} and ${question.fieldB.label} are verified.`}
                  {question.questionType === 'verify-boolean' &&
                    `Both the remainder and your Yes/No conclusion are verified.`}
                  {question.questionType === 'mcq' && question.explanation}
                </p>
              </div>
            </div>
          ) : (
            <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 flex items-start gap-3 text-rose-900">
              <AlertCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
              <div className="space-y-1">
                <h3 className="font-bold text-sm">Answer needs correction</h3>
                <ul className="text-xs text-rose-800 space-y-0.5 list-disc pl-4">
                  {(question.questionType === 'division' ||
                    question.questionType === 'prove-division') && (
                    <>
                      {!question.quotientCorrect && (
                        <li>
                          <strong>Quotient q({varLabel}) is incorrect:</strong> Check the leading-term division in the working below.
                        </li>
                      )}
                      {!question.remainderCorrect && (
                        <li>
                          <strong>Remainder r({varLabel}) is incorrect:</strong> Check the final subtraction step below.
                        </li>
                      )}
                    </>
                  )}
                  {question.questionType === 'expression' && (
                    <li>
                      <strong>{question.answerLabel} is incorrect:</strong>{' '}
                      {question.matchMode === 'factored'
                        ? 'Check the middle-term split and factor signs below.'
                        : question.matchMode === 'factor-list'
                        ? 'Check the sign of each factor (x − α) from the given zeros below.'
                        : 'Check the formula substitution and algebraic simplification below.'}
                    </li>
                  )}
                  {question.questionType === 'dual-input' && (
                    <>
                      {!question.fieldACorrect && (
                        <li>
                          <strong>{question.fieldA.label} is incorrect:</strong>{' '}
                          {question.fieldA.mode === 'equation'
                            ? 'Check the variables, signs, and equation format (LHS = RHS) below.'
                            : question.exerciseId.startsWith('cgbse-g10-math-c2-')
                            ? 'Check the substitution or elimination working below.'
                            : question.unorderedPair
                            ? 'Check the signs and factors in the working below.'
                            : 'Check the sign and ratio in the working below.'}
                        </li>
                      )}
                      {!question.fieldBCorrect && (
                        <li>
                          <strong>{question.fieldB.label} is incorrect:</strong>{' '}
                          {question.fieldB.mode === 'equation'
                            ? 'Check the variables, signs, and equation format (LHS = RHS) below.'
                            : question.exerciseId.startsWith('cgbse-g10-math-c2-')
                            ? 'Check the substitution or elimination working below.'
                            : question.unorderedPair
                            ? 'Check the signs and factors in the working below.'
                            : 'Check the sign and ratio in the working below.'}
                        </li>
                      )}
                    </>
                  )}
                  {question.questionType === 'verify-boolean' && (
                    <>
                      {!question.choiceCorrect && (
                        <li>
                          <strong>Yes / No conclusion is incorrect:</strong> Check whether the remainder equals 0.
                        </li>
                      )}
                      {!question.remainderCorrect && (
                        <li>
                          <strong>Remainder r({question.variable}) is incorrect:</strong> Check the final subtraction step{' '}
                          {question.workingHeading ? 'in the working below' : 'in the long division below'}.
                        </li>
                      )}
                    </>
                  )}
                  {question.questionType === 'mcq' && (
                    <li>Review the explanation below and try again.</li>
                  )}
                </ul>
              </div>
            </div>
          )}
        </div>
      )}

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
              {question.questionType === 'expression' || question.questionType === 'dual-input'
                ? question.formulaHeading
                : question.questionType === 'mcq'
                ? 'Concept Explanation'
                : question.questionType === 'verify-boolean'
                ? question.workingHeading || 'Textbook Long-Division Format'
                : 'Textbook Long-Division Format'}
            </span>
          </div>

          {(question.questionType === 'division' ||
            question.questionType === 'prove-division' ||
            question.questionType === 'verify-boolean') && (
            <div className="w-full max-w-full overflow-x-auto rounded-xl bg-slate-950 text-slate-100 border border-slate-800 p-4 sm:p-6 shadow-xs">
              <pre className="font-mono text-xs sm:text-sm leading-relaxed tracking-wide text-emerald-300 whitespace-pre select-all w-max min-w-full">
                {question.textbookWorking}
              </pre>
            </div>
          )}

          {(question.questionType === 'expression' || question.questionType === 'dual-input') && (
            <div className="w-full max-w-full overflow-x-auto rounded-xl bg-slate-950 text-slate-100 border border-slate-800 p-4 sm:p-5 shadow-xs">
              <pre className="font-mono text-xs sm:text-sm leading-relaxed tracking-wide text-emerald-300 whitespace-pre select-all w-max min-w-full">
                {question.solutionWorking}
              </pre>
            </div>
          )}

          {question.questionType === 'mcq' && (
            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-xs sm:text-sm text-slate-800 leading-relaxed">
              {question.explanation}
            </div>
          )}

          {(question.questionType === 'division' || question.questionType === 'prove-division') && (
            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex flex-wrap items-center justify-between gap-2.5 text-xs sm:text-sm overflow-x-auto max-w-full">
              <div className="flex items-center gap-2 min-w-0">
                <span className="font-semibold text-slate-600 whitespace-nowrap">
                  Quotient q({varLabel}):
                </span>
                <span className="font-mono font-bold text-blue-700 bg-white px-2.5 py-0.5 rounded border border-slate-300 whitespace-nowrap">
                  {question.expectedQuotient}
                </span>
              </div>
              <div className="flex items-center gap-2 min-w-0">
                <span className="font-semibold text-slate-600 whitespace-nowrap">
                  Remainder r({varLabel}):
                </span>
                <span className="font-mono font-bold text-emerald-700 bg-white px-2.5 py-0.5 rounded border border-slate-300 whitespace-nowrap">
                  {question.expectedRemainder}
                </span>
              </div>
            </div>
          )}

          {question.questionType === 'prove-division' && (
            <div className="px-3.5 py-2.5 rounded-xl bg-emerald-50 border border-emerald-200 text-xs sm:text-sm font-semibold text-emerald-900 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>{question.proofConclusion}</span>
            </div>
          )}

          {question.questionType === 'expression' && (
            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex flex-wrap items-center justify-between gap-2.5 text-xs sm:text-sm overflow-x-auto max-w-full">
              <span className="font-semibold text-slate-600 whitespace-nowrap">
                {question.answerLabel}:
              </span>
              <span className="font-mono font-bold text-emerald-700 bg-white px-2.5 py-0.5 rounded border border-slate-300 whitespace-nowrap">
                {question.expectedAnswer}
                {question.unitSuffix ? ` ${question.unitSuffix}` : ''}
              </span>
            </div>
          )}

          {question.questionType === 'dual-input' && (
            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex flex-wrap items-center justify-between gap-2.5 text-xs sm:text-sm overflow-x-auto max-w-full">
              <div className="flex items-center gap-2 min-w-0">
                <span className="font-semibold text-slate-600 whitespace-nowrap">
                  {question.fieldA.label}:
                </span>
                <span className="font-mono font-bold text-blue-700 bg-white px-2.5 py-0.5 rounded border border-slate-300 whitespace-nowrap">
                  {question.fieldA.expected}
                  {question.fieldA.unitSuffix ? ` ${question.fieldA.unitSuffix}` : ''}
                </span>
              </div>
              <div className="flex items-center gap-2 min-w-0">
                <span className="font-semibold text-slate-600 whitespace-nowrap">
                  {question.fieldB.label}:
                </span>
                <span className="font-mono font-bold text-emerald-700 bg-white px-2.5 py-0.5 rounded border border-slate-300 whitespace-nowrap">
                  {question.fieldB.expected}
                  {question.fieldB.unitSuffix ? ` ${question.fieldB.unitSuffix}` : ''}
                </span>
              </div>
            </div>
          )}

          {question.questionType === 'verify-boolean' && (
            <div className="space-y-2.5">
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex flex-wrap items-center justify-between gap-2.5 text-xs sm:text-sm overflow-x-auto max-w-full">
                {question.expectedQuotient && (
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="font-semibold text-slate-600 whitespace-nowrap">
                      Quotient q({question.variable}):
                    </span>
                    <span className="font-mono font-bold text-blue-700 bg-white px-2.5 py-0.5 rounded border border-slate-300 whitespace-nowrap">
                      {question.expectedQuotient}
                    </span>
                  </div>
                )}
                <div className="flex items-center gap-2 min-w-0">
                  <span className="font-semibold text-slate-600 whitespace-nowrap">
                    Remainder r({question.variable}):
                  </span>
                  <span className="font-mono font-bold text-emerald-700 bg-white px-2.5 py-0.5 rounded border border-slate-300 whitespace-nowrap">
                    {question.expectedRemainder}
                  </span>
                </div>
              </div>
              <div className="px-3.5 py-2.5 rounded-xl bg-blue-50 border border-blue-200 text-xs sm:text-sm font-semibold text-blue-950">
                {question.conclusionText}
              </div>
            </div>
          )}

          {question.steps && question.steps.length > 0 && (
            <div className="space-y-2 min-w-0 max-w-full">
              <h4 className="text-xs font-bold text-slate-700">Calculation Steps</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2 min-w-0">
                {question.steps.map((step) => (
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
          )}
        </div>
      )}
    </div>
  );
};
