import React, { useEffect, useMemo, useState } from 'react';
import { Chapter } from '../../types/academic';
import { fetchChaptersBySubject } from '../../data/mockAcademicData';
import { useClassesState } from './ClassesStateContext';
import { useUserPreferences } from '../../context/UserPreferencesContext';
import { Badge } from '../../components/ui/Badge';
import { EmptyState } from '../../components/ui/EmptyState';
import {
  formatChapterDisplayTitle,
  getChapterReadiness,
} from '../../utils/contentReadiness';
import {
  CGBSE_CLASS_10_GRADE,
  getRealExercise1Progress,
  getRealLinearEqEx1Progress,
  getRealLinearEqEx2Progress,
  getRealLinearEqEx3Progress,
  getRealQuadraticEqEx1Progress,
  getRealQuadraticEqEx2Progress,
  getRealQuadraticEqEx3Progress,
  getRealQuadraticEqEx4Progress,
  getRealQuadraticEqEx5Progress,
  getRealArithmeticProgEx1Progress,
  getRealArithmeticProgEx2Progress,
  getRealArithmeticProgEx3Progress,
  getRealRatioPropEx1Progress,
  getRealRatioPropEx2Progress,
  getRealRatioPropEx3Progress,
  getRealCoordGeomEx1Progress,
  getRealCoordGeomEx2Progress,
  getRealCoordGeomEx3Progress,
  getRealGraphsEx1Progress,
  getRealBankingTaxEx1Progress,
  getRealBankingTaxEx2Progress,
  getRealTrigoEx1Progress,
  getRealTrigoEx2Progress,
  getRealTrigoEx3Progress,
  getRealHeightDistEx1Progress,
  getRealSimilarityEx1Progress,
  getRealSimilarityEx2Progress,
  getRealSimilarityEx3Progress,
  getRealSimilarityEx4Progress,
  getRealSimilarityEx5Progress,
  getRealCirclesEx1Progress,
  getRealCirclesEx2Progress,
  getRealCirclesEx3Progress,
  getRealCirclesEx4Progress,
  getRealCirclesEx5Progress,
  getRealConstructionsEx1Progress,
  getRealConstructionsEx2Progress,
  getRealConstructionsEx3Progress,
  getRealProofsEx1Progress,
  getRealProofsEx2Progress,
  getRealProofsEx3Progress,
  getRealSolidsEx1Progress,
  getRealSolidsEx2Progress,
  getRealSolidsEx3Progress,
  getRealSolidsEx4Progress,
  getRealSolidsEx5Progress,
  getRealDataAnalysisEx1Progress,
  getRealDataAnalysisEx2Progress,
} from '../../utils/homeProgress';
import { AlertCircle, ArrowRight, CheckCircle2, Layers, Loader2 } from 'lucide-react';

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

  const polynomialsProgress = useMemo(() => {
    if (board !== 'cgbse' || selectedSubject?.id !== 'cgbse-g10-math') {
      return null;
    }
    return getRealExercise1Progress('cgbse', CGBSE_CLASS_10_GRADE);
  }, [board, selectedSubject?.id]);

  const linearEqProgress = useMemo(() => {
    if (board !== 'cgbse' || selectedSubject?.id !== 'cgbse-g10-math') {
      return null;
    }
    return getRealLinearEqEx1Progress('cgbse', CGBSE_CLASS_10_GRADE);
  }, [board, selectedSubject?.id]);

  const linearEqEx2Progress = useMemo(() => {
    if (board !== 'cgbse' || selectedSubject?.id !== 'cgbse-g10-math') {
      return null;
    }
    return getRealLinearEqEx2Progress('cgbse', CGBSE_CLASS_10_GRADE);
  }, [board, selectedSubject?.id]);

  const linearEqEx3Progress = useMemo(() => {
    if (board !== 'cgbse' || selectedSubject?.id !== 'cgbse-g10-math') {
      return null;
    }
    return getRealLinearEqEx3Progress('cgbse', CGBSE_CLASS_10_GRADE);
  }, [board, selectedSubject?.id]);

  const quadraticEqEx1Progress = useMemo(() => {
    if (board !== 'cgbse' || selectedSubject?.id !== 'cgbse-g10-math') {
      return null;
    }
    return getRealQuadraticEqEx1Progress('cgbse', CGBSE_CLASS_10_GRADE);
  }, [board, selectedSubject?.id]);

  const quadraticEqEx2Progress = useMemo(() => {
    if (board !== 'cgbse' || selectedSubject?.id !== 'cgbse-g10-math') {
      return null;
    }
    return getRealQuadraticEqEx2Progress('cgbse', CGBSE_CLASS_10_GRADE);
  }, [board, selectedSubject?.id]);

  const quadraticEqEx3Progress = useMemo(() => {
    if (board !== 'cgbse' || selectedSubject?.id !== 'cgbse-g10-math') {
      return null;
    }
    return getRealQuadraticEqEx3Progress('cgbse', CGBSE_CLASS_10_GRADE);
  }, [board, selectedSubject?.id]);

  const quadraticEqEx4Progress = useMemo(() => {
    if (board !== 'cgbse' || selectedSubject?.id !== 'cgbse-g10-math') {
      return null;
    }
    return getRealQuadraticEqEx4Progress('cgbse', CGBSE_CLASS_10_GRADE);
  }, [board, selectedSubject?.id]);

  const quadraticEqEx5Progress = useMemo(() => {
    if (board !== 'cgbse' || selectedSubject?.id !== 'cgbse-g10-math') {
      return null;
    }
    return getRealQuadraticEqEx5Progress('cgbse', CGBSE_CLASS_10_GRADE);
  }, [board, selectedSubject?.id]);

  const arithmeticProgEx1Progress = useMemo(() => {
    if (board !== 'cgbse' || selectedSubject?.id !== 'cgbse-g10-math') {
      return null;
    }
    return getRealArithmeticProgEx1Progress('cgbse', CGBSE_CLASS_10_GRADE);
  }, [board, selectedSubject?.id]);

  const arithmeticProgEx2Progress = useMemo(() => {
    if (board !== 'cgbse' || selectedSubject?.id !== 'cgbse-g10-math') {
      return null;
    }
    return getRealArithmeticProgEx2Progress('cgbse', CGBSE_CLASS_10_GRADE);
  }, [board, selectedSubject?.id]);

  const arithmeticProgEx3Progress = useMemo(() => {
    if (board !== 'cgbse' || selectedSubject?.id !== 'cgbse-g10-math') {
      return null;
    }
    return getRealArithmeticProgEx3Progress('cgbse', CGBSE_CLASS_10_GRADE);
  }, [board, selectedSubject?.id]);

  const ratioPropEx1Progress = useMemo(() => {
    if (board !== 'cgbse' || selectedSubject?.id !== 'cgbse-g10-math') {
      return null;
    }
    return getRealRatioPropEx1Progress('cgbse', CGBSE_CLASS_10_GRADE);
  }, [board, selectedSubject?.id]);

  const ratioPropEx2Progress = useMemo(() => {
    if (board !== 'cgbse' || selectedSubject?.id !== 'cgbse-g10-math') {
      return null;
    }
    return getRealRatioPropEx2Progress('cgbse', CGBSE_CLASS_10_GRADE);
  }, [board, selectedSubject?.id]);

  const ratioPropEx3Progress = useMemo(() => {
    if (board !== 'cgbse' || selectedSubject?.id !== 'cgbse-g10-math') {
      return null;
    }
    return getRealRatioPropEx3Progress('cgbse', CGBSE_CLASS_10_GRADE);
  }, [board, selectedSubject?.id]);

  const coordGeomEx1Progress = useMemo(() => {
    if (board !== 'cgbse' || selectedSubject?.id !== 'cgbse-g10-math') {
      return null;
    }
    return getRealCoordGeomEx1Progress('cgbse', CGBSE_CLASS_10_GRADE);
  }, [board, selectedSubject?.id]);

  const coordGeomEx2Progress = useMemo(() => {
    if (board !== 'cgbse' || selectedSubject?.id !== 'cgbse-g10-math') {
      return null;
    }
    return getRealCoordGeomEx2Progress('cgbse', CGBSE_CLASS_10_GRADE);
  }, [board, selectedSubject?.id]);

  const coordGeomEx3Progress = useMemo(() => {
    if (board !== 'cgbse' || selectedSubject?.id !== 'cgbse-g10-math') {
      return null;
    }
    return getRealCoordGeomEx3Progress('cgbse', CGBSE_CLASS_10_GRADE);
  }, [board, selectedSubject?.id]);

  const graphsEx1Progress = useMemo(() => {
    if (board !== 'cgbse' || selectedSubject?.id !== 'cgbse-g10-math') {
      return null;
    }
    return getRealGraphsEx1Progress('cgbse', CGBSE_CLASS_10_GRADE);
  }, [board, selectedSubject?.id]);

  const bankingTaxEx1Progress = useMemo(() => {
    if (board !== 'cgbse' || selectedSubject?.id !== 'cgbse-g10-math') {
      return null;
    }
    return getRealBankingTaxEx1Progress('cgbse', CGBSE_CLASS_10_GRADE);
  }, [board, selectedSubject?.id]);

  const bankingTaxEx2Progress = useMemo(() => {
    if (board !== 'cgbse' || selectedSubject?.id !== 'cgbse-g10-math') {
      return null;
    }
    return getRealBankingTaxEx2Progress('cgbse', CGBSE_CLASS_10_GRADE);
  }, [board, selectedSubject?.id]);

  const trigoEx1Progress = useMemo(() => {
    if (board !== 'cgbse' || selectedSubject?.id !== 'cgbse-g10-math') {
      return null;
    }
    return getRealTrigoEx1Progress('cgbse', CGBSE_CLASS_10_GRADE);
  }, [board, selectedSubject?.id]);

  const trigoEx2Progress = useMemo(() => {
    if (board !== 'cgbse' || selectedSubject?.id !== 'cgbse-g10-math') {
      return null;
    }
    return getRealTrigoEx2Progress('cgbse', CGBSE_CLASS_10_GRADE);
  }, [board, selectedSubject?.id]);

  const trigoEx3Progress = useMemo(() => {
    if (board !== 'cgbse' || selectedSubject?.id !== 'cgbse-g10-math') {
      return null;
    }
    return getRealTrigoEx3Progress('cgbse', CGBSE_CLASS_10_GRADE);
  }, [board, selectedSubject?.id]);

  const heightDistEx1Progress = useMemo(() => {
    if (board !== 'cgbse' || selectedSubject?.id !== 'cgbse-g10-math') {
      return null;
    }
    return getRealHeightDistEx1Progress('cgbse', CGBSE_CLASS_10_GRADE);
  }, [board, selectedSubject?.id]);

  const similarityEx1Progress = useMemo(() => {
    if (board !== 'cgbse' || selectedSubject?.id !== 'cgbse-g10-math') {
      return null;
    }
    return getRealSimilarityEx1Progress('cgbse', CGBSE_CLASS_10_GRADE);
  }, [board, selectedSubject?.id]);

  const similarityEx2Progress = useMemo(() => {
    if (board !== 'cgbse' || selectedSubject?.id !== 'cgbse-g10-math') {
      return null;
    }
    return getRealSimilarityEx2Progress('cgbse', CGBSE_CLASS_10_GRADE);
  }, [board, selectedSubject?.id]);

  const similarityEx3Progress = useMemo(() => {
    if (board !== 'cgbse' || selectedSubject?.id !== 'cgbse-g10-math') {
      return null;
    }
    return getRealSimilarityEx3Progress('cgbse', CGBSE_CLASS_10_GRADE);
  }, [board, selectedSubject?.id]);

  const similarityEx4Progress = useMemo(() => {
    if (board !== 'cgbse' || selectedSubject?.id !== 'cgbse-g10-math') {
      return null;
    }
    return getRealSimilarityEx4Progress('cgbse', CGBSE_CLASS_10_GRADE);
  }, [board, selectedSubject?.id]);

  const similarityEx5Progress = useMemo(() => {
    if (board !== 'cgbse' || selectedSubject?.id !== 'cgbse-g10-math') {
      return null;
    }
    return getRealSimilarityEx5Progress('cgbse', CGBSE_CLASS_10_GRADE);
  }, [board, selectedSubject?.id]);

  const circlesEx1Progress = useMemo(() => {
    if (board !== 'cgbse' || selectedSubject?.id !== 'cgbse-g10-math') {
      return null;
    }
    return getRealCirclesEx1Progress('cgbse', CGBSE_CLASS_10_GRADE);
  }, [board, selectedSubject?.id]);

  const circlesEx2Progress = useMemo(() => {
    if (board !== 'cgbse' || selectedSubject?.id !== 'cgbse-g10-math') {
      return null;
    }
    return getRealCirclesEx2Progress('cgbse', CGBSE_CLASS_10_GRADE);
  }, [board, selectedSubject?.id]);

  const circlesEx3Progress = useMemo(() => {
    if (board !== 'cgbse' || selectedSubject?.id !== 'cgbse-g10-math') {
      return null;
    }
    return getRealCirclesEx3Progress('cgbse', CGBSE_CLASS_10_GRADE);
  }, [board, selectedSubject?.id]);

  const circlesEx4Progress = useMemo(() => {
    if (board !== 'cgbse' || selectedSubject?.id !== 'cgbse-g10-math') {
      return null;
    }
    return getRealCirclesEx4Progress('cgbse', CGBSE_CLASS_10_GRADE);
  }, [board, selectedSubject?.id]);

  const circlesEx5Progress = useMemo(() => {
    if (board !== 'cgbse' || selectedSubject?.id !== 'cgbse-g10-math') {
      return null;
    }
    return getRealCirclesEx5Progress('cgbse', CGBSE_CLASS_10_GRADE);
  }, [board, selectedSubject?.id]);

  const constructionsEx1Progress = useMemo(() => {
    if (board !== 'cgbse' || selectedSubject?.id !== 'cgbse-g10-math') {
      return null;
    }
    return getRealConstructionsEx1Progress('cgbse', CGBSE_CLASS_10_GRADE);
  }, [board, selectedSubject?.id]);

  const constructionsEx2Progress = useMemo(() => {
    if (board !== 'cgbse' || selectedSubject?.id !== 'cgbse-g10-math') {
      return null;
    }
    return getRealConstructionsEx2Progress('cgbse', CGBSE_CLASS_10_GRADE);
  }, [board, selectedSubject?.id]);

  const constructionsEx3Progress = useMemo(() => {
    if (board !== 'cgbse' || selectedSubject?.id !== 'cgbse-g10-math') {
      return null;
    }
    return getRealConstructionsEx3Progress('cgbse', CGBSE_CLASS_10_GRADE);
  }, [board, selectedSubject?.id]);

  const proofsEx1Progress = useMemo(() => {
    if (board !== 'cgbse' || selectedSubject?.id !== 'cgbse-g10-math') {
      return null;
    }
    return getRealProofsEx1Progress('cgbse', CGBSE_CLASS_10_GRADE);
  }, [board, selectedSubject?.id]);

  const proofsEx2Progress = useMemo(() => {
    if (board !== 'cgbse' || selectedSubject?.id !== 'cgbse-g10-math') {
      return null;
    }
    return getRealProofsEx2Progress('cgbse', CGBSE_CLASS_10_GRADE);
  }, [board, selectedSubject?.id]);

  const proofsEx3Progress = useMemo(() => {
    if (board !== 'cgbse' || selectedSubject?.id !== 'cgbse-g10-math') {
      return null;
    }
    return getRealProofsEx3Progress('cgbse', CGBSE_CLASS_10_GRADE);
  }, [board, selectedSubject?.id]);

  const solidsEx1Progress = useMemo(() => {
    if (board !== 'cgbse' || selectedSubject?.id !== 'cgbse-g10-math') {
      return null;
    }
    return getRealSolidsEx1Progress('cgbse', CGBSE_CLASS_10_GRADE);
  }, [board, selectedSubject?.id]);

  const solidsEx2Progress = useMemo(() => {
    if (board !== 'cgbse' || selectedSubject?.id !== 'cgbse-g10-math') {
      return null;
    }
    return getRealSolidsEx2Progress('cgbse', CGBSE_CLASS_10_GRADE);
  }, [board, selectedSubject?.id]);

  const solidsEx3Progress = useMemo(() => {
    if (board !== 'cgbse' || selectedSubject?.id !== 'cgbse-g10-math') {
      return null;
    }
    return getRealSolidsEx3Progress('cgbse', CGBSE_CLASS_10_GRADE);
  }, [board, selectedSubject?.id]);

  const solidsEx4Progress = useMemo(() => {
    if (board !== 'cgbse' || selectedSubject?.id !== 'cgbse-g10-math') {
      return null;
    }
    return getRealSolidsEx4Progress('cgbse', CGBSE_CLASS_10_GRADE);
  }, [board, selectedSubject?.id]);

  const solidsEx5Progress = useMemo(() => {
    if (board !== 'cgbse' || selectedSubject?.id !== 'cgbse-g10-math') {
      return null;
    }
    return getRealSolidsEx5Progress('cgbse', CGBSE_CLASS_10_GRADE);
  }, [board, selectedSubject?.id]);

  const dataAnalysisEx1Progress = useMemo(() => {
    if (board !== 'cgbse' || selectedSubject?.id !== 'cgbse-g10-math') {
      return null;
    }
    return getRealDataAnalysisEx1Progress('cgbse', CGBSE_CLASS_10_GRADE);
  }, [board, selectedSubject?.id]);

  const dataAnalysisEx2Progress = useMemo(() => {
    if (board !== 'cgbse' || selectedSubject?.id !== 'cgbse-g10-math') {
      return null;
    }
    return getRealDataAnalysisEx2Progress('cgbse', CGBSE_CLASS_10_GRADE);
  }, [board, selectedSubject?.id]);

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

  const readyChaptersCount = chapters.filter(
    (ch) => getChapterReadiness(ch.id, board).isReady
  ).length;

  return (
    <div className="w-full min-w-0 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600 min-w-0">
        <span className="tabular-nums">
          {readyChaptersCount > 0 ? (
            <>
              <strong className="font-semibold text-emerald-700">{readyChaptersCount}</strong> of{' '}
              {chapters.length} chapters ready to study · Remaining syllabus chapters coming soon
            </>
          ) : (
            <>
              Full syllabus listed ({chapters.length} chapters) · Study chapters coming soon
            </>
          )}
        </span>
      </div>

      <div className="w-full min-w-0 space-y-3">
        {chapters.map((chapter) => {
          const readiness = getChapterReadiness(chapter.id, board);
          const displayTitle = formatChapterDisplayTitle(chapter.name);
          const orderLabel = chapter.order.toString().padStart(2, '0');
          const showPolyProgress =
            readiness.isReady &&
            chapter.id === 'cgbse-g10-math-c1' &&
            Boolean(polynomialsProgress?.hasStarted);
          const showLinearEqProgress =
            readiness.isReady &&
            chapter.id === 'cgbse-g10-math-c2' &&
            Boolean(linearEqProgress?.hasStarted);
          const showLinearEqEx2Progress =
            readiness.isReady &&
            chapter.id === 'cgbse-g10-math-c2' &&
            Boolean(linearEqEx2Progress?.hasStarted);
          const showLinearEqEx3Progress =
            readiness.isReady &&
            chapter.id === 'cgbse-g10-math-c2' &&
            Boolean(linearEqEx3Progress?.hasStarted);
          const showQuadraticEqEx1Progress =
            readiness.isReady &&
            chapter.id === 'cgbse-g10-math-c3' &&
            Boolean(quadraticEqEx1Progress?.hasStarted);
          const showQuadraticEqEx2Progress =
            readiness.isReady &&
            chapter.id === 'cgbse-g10-math-c3' &&
            Boolean(quadraticEqEx2Progress?.hasStarted);
          const showQuadraticEqEx3Progress =
            readiness.isReady &&
            chapter.id === 'cgbse-g10-math-c3' &&
            Boolean(quadraticEqEx3Progress?.hasStarted);
          const showQuadraticEqEx4Progress =
            readiness.isReady &&
            chapter.id === 'cgbse-g10-math-c3' &&
            Boolean(quadraticEqEx4Progress?.hasStarted);
          const showQuadraticEqEx5Progress =
            readiness.isReady &&
            chapter.id === 'cgbse-g10-math-c3' &&
            Boolean(quadraticEqEx5Progress?.hasStarted);
          const showArithmeticProgEx1Progress =
            readiness.isReady &&
            chapter.id === 'cgbse-g10-math-c4' &&
            Boolean(arithmeticProgEx1Progress?.hasStarted);
          const showArithmeticProgEx2Progress =
            readiness.isReady &&
            chapter.id === 'cgbse-g10-math-c4' &&
            Boolean(arithmeticProgEx2Progress?.hasStarted);
          const showArithmeticProgEx3Progress =
            readiness.isReady &&
            chapter.id === 'cgbse-g10-math-c4' &&
            Boolean(arithmeticProgEx3Progress?.hasStarted);
          const showRatioPropEx1Progress =
            readiness.isReady &&
            chapter.id === 'cgbse-g10-math-c5' &&
            Boolean(ratioPropEx1Progress?.hasStarted);
          const showRatioPropEx2Progress =
            readiness.isReady &&
            chapter.id === 'cgbse-g10-math-c5' &&
            Boolean(ratioPropEx2Progress?.hasStarted);
          const showRatioPropEx3Progress =
            readiness.isReady &&
            chapter.id === 'cgbse-g10-math-c5' &&
            Boolean(ratioPropEx3Progress?.hasStarted);
          const showCoordGeomEx1Progress =
            readiness.isReady &&
            chapter.id === 'cgbse-g10-math-c6' &&
            Boolean(coordGeomEx1Progress?.hasStarted);
          const showCoordGeomEx2Progress =
            readiness.isReady &&
            chapter.id === 'cgbse-g10-math-c6' &&
            Boolean(coordGeomEx2Progress?.hasStarted);
          const showCoordGeomEx3Progress =
            readiness.isReady &&
            chapter.id === 'cgbse-g10-math-c6' &&
            Boolean(coordGeomEx3Progress?.hasStarted);
          const showGraphsEx1Progress =
            readiness.isReady &&
            chapter.id === 'cgbse-g10-math-c7' &&
            Boolean(graphsEx1Progress?.hasStarted);
          const showBankingTaxEx1Progress =
            readiness.isReady &&
            chapter.id === 'cgbse-g10-math-c8' &&
            Boolean(bankingTaxEx1Progress?.hasStarted);
          const showBankingTaxEx2Progress =
            readiness.isReady &&
            chapter.id === 'cgbse-g10-math-c8' &&
            Boolean(bankingTaxEx2Progress?.hasStarted);
          const showTrigoEx1Progress =
            readiness.isReady &&
            chapter.id === 'cgbse-g10-math-c9' &&
            Boolean(trigoEx1Progress?.hasStarted);
          const showTrigoEx2Progress =
            readiness.isReady &&
            chapter.id === 'cgbse-g10-math-c9' &&
            Boolean(trigoEx2Progress?.hasStarted);
          const showTrigoEx3Progress =
            readiness.isReady &&
            chapter.id === 'cgbse-g10-math-c9' &&
            Boolean(trigoEx3Progress?.hasStarted);
          const showHeightDistEx1Progress =
            readiness.isReady &&
            chapter.id === 'cgbse-g10-math-c10' &&
            Boolean(heightDistEx1Progress?.hasStarted);
          const showSimilarityEx1Progress =
            readiness.isReady &&
            chapter.id === 'cgbse-g10-math-c11' &&
            Boolean(similarityEx1Progress?.hasStarted);
          const showSimilarityEx2Progress =
            readiness.isReady &&
            chapter.id === 'cgbse-g10-math-c11' &&
            Boolean(similarityEx2Progress?.hasStarted);
          const showSimilarityEx3Progress =
            readiness.isReady &&
            chapter.id === 'cgbse-g10-math-c11' &&
            Boolean(similarityEx3Progress?.hasStarted);
          const showSimilarityEx4Progress =
            readiness.isReady &&
            chapter.id === 'cgbse-g10-math-c11' &&
            Boolean(similarityEx4Progress?.hasStarted);
          const showSimilarityEx5Progress =
            readiness.isReady &&
            chapter.id === 'cgbse-g10-math-c11' &&
            Boolean(similarityEx5Progress?.hasStarted);
          const showCirclesEx1Progress =
            readiness.isReady &&
            chapter.id === 'cgbse-g10-math-c12' &&
            Boolean(circlesEx1Progress?.hasStarted);
          const showCirclesEx2Progress =
            readiness.isReady &&
            chapter.id === 'cgbse-g10-math-c12' &&
            Boolean(circlesEx2Progress?.hasStarted);
          const showCirclesEx3Progress =
            readiness.isReady &&
            chapter.id === 'cgbse-g10-math-c12' &&
            Boolean(circlesEx3Progress?.hasStarted);
          const showCirclesEx4Progress =
            readiness.isReady &&
            chapter.id === 'cgbse-g10-math-c12' &&
            Boolean(circlesEx4Progress?.hasStarted);
          const showCirclesEx5Progress =
            readiness.isReady &&
            chapter.id === 'cgbse-g10-math-c12' &&
            Boolean(circlesEx5Progress?.hasStarted);
          const showConstructionsEx1Progress =
            readiness.isReady &&
            chapter.id === 'cgbse-g10-math-c13' &&
            Boolean(constructionsEx1Progress?.hasStarted);
          const showConstructionsEx2Progress =
            readiness.isReady &&
            chapter.id === 'cgbse-g10-math-c13' &&
            Boolean(constructionsEx2Progress?.hasStarted);
          const showConstructionsEx3Progress =
            readiness.isReady &&
            chapter.id === 'cgbse-g10-math-c13' &&
            Boolean(constructionsEx3Progress?.hasStarted);
          const showProofsEx1Progress =
            readiness.isReady &&
            chapter.id === 'cgbse-g10-math-c14' &&
            Boolean(proofsEx1Progress?.hasStarted);
          const showProofsEx2Progress =
            readiness.isReady &&
            chapter.id === 'cgbse-g10-math-c14' &&
            Boolean(proofsEx2Progress?.hasStarted);
          const showProofsEx3Progress =
            readiness.isReady &&
            chapter.id === 'cgbse-g10-math-c14' &&
            Boolean(proofsEx3Progress?.hasStarted);
          const showSolidsEx1Progress =
            readiness.isReady &&
            chapter.id === 'cgbse-g10-math-c15' &&
            Boolean(solidsEx1Progress?.hasStarted);
          const showSolidsEx2Progress =
            readiness.isReady &&
            chapter.id === 'cgbse-g10-math-c15' &&
            Boolean(solidsEx2Progress?.hasStarted);
          const showSolidsEx3Progress =
            readiness.isReady &&
            chapter.id === 'cgbse-g10-math-c15' &&
            Boolean(solidsEx3Progress?.hasStarted);
          const showSolidsEx4Progress =
            readiness.isReady &&
            chapter.id === 'cgbse-g10-math-c15' &&
            Boolean(solidsEx4Progress?.hasStarted);
          const showSolidsEx5Progress =
            readiness.isReady &&
            chapter.id === 'cgbse-g10-math-c15' &&
            Boolean(solidsEx5Progress?.hasStarted);
          const showDataAnalysisEx1Progress =
            readiness.isReady &&
            chapter.id === 'cgbse-g10-math-c16' &&
            Boolean(dataAnalysisEx1Progress?.hasStarted);
          const showDataAnalysisEx2Progress =
            readiness.isReady &&
            chapter.id === 'cgbse-g10-math-c16' &&
            Boolean(dataAnalysisEx2Progress?.hasStarted);

          if (readiness.isReady) {
            return (
              <button
                key={chapter.id}
                type="button"
                onClick={() => setSelectedChapter(chapter)}
                className="w-full min-w-0 box-border text-left bg-white border border-slate-200/90 rounded-xl shadow-2xs hover:shadow-md hover:border-blue-300 transition-all duration-200 cursor-pointer p-3.5 sm:p-5 group flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
              >
                <div className="flex items-start gap-3 sm:gap-4 min-w-0">
                  <div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-200/80 flex items-center justify-center text-blue-700 font-mono tabular-nums text-sm font-bold shrink-0">
                    {orderLabel}
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-sm font-bold text-slate-900 group-hover:text-blue-700 transition-colors tracking-tight">
                      {displayTitle}
                    </h3>
                    <p className="text-xs text-slate-600 mt-1 line-clamp-1">
                      {chapter.description}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2 sm:gap-2.5 min-w-0 max-w-full sm:shrink-0 self-start sm:self-center">
                  {showPolyProgress && polynomialsProgress && (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 tabular-nums whitespace-nowrap">
                      <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                      {polynomialsProgress.isComplete
                        ? 'Ex 1 Complete'
                        : `Ex 1: ${polynomialsProgress.solvedCount}/${polynomialsProgress.totalQuestions} solved`}
                    </span>
                  )}
                  {showLinearEqProgress && linearEqProgress && (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 tabular-nums whitespace-nowrap">
                      <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                      {linearEqProgress.isComplete
                        ? 'Ex 1 Complete'
                        : `Ex 1: ${linearEqProgress.solvedCount}/${linearEqProgress.totalQuestions} solved`}
                    </span>
                  )}
                  {showLinearEqEx2Progress && linearEqEx2Progress && (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 tabular-nums whitespace-nowrap">
                      <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                      {linearEqEx2Progress.isComplete
                        ? 'Ex 2 Complete'
                        : `Ex 2: ${linearEqEx2Progress.solvedCount}/${linearEqEx2Progress.totalQuestions} solved`}
                    </span>
                  )}
                  {showLinearEqEx3Progress && linearEqEx3Progress && (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 tabular-nums whitespace-nowrap">
                      <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                      {linearEqEx3Progress.isComplete
                        ? 'Ex 3 Complete'
                        : `Ex 3: ${linearEqEx3Progress.solvedCount}/${linearEqEx3Progress.totalQuestions} solved`}
                    </span>
                  )}
                  {showQuadraticEqEx1Progress && quadraticEqEx1Progress && (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 tabular-nums whitespace-nowrap">
                      <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                      {quadraticEqEx1Progress.isComplete
                        ? 'Ex 1 Complete'
                        : `Ex 1: ${quadraticEqEx1Progress.solvedCount}/${quadraticEqEx1Progress.totalQuestions} solved`}
                    </span>
                  )}
                  {showQuadraticEqEx2Progress && quadraticEqEx2Progress && (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 tabular-nums whitespace-nowrap">
                      <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                      {quadraticEqEx2Progress.isComplete
                        ? 'Ex 2 Complete'
                        : `Ex 2: ${quadraticEqEx2Progress.solvedCount}/${quadraticEqEx2Progress.totalQuestions} solved`}
                    </span>
                  )}
                  {showQuadraticEqEx3Progress && quadraticEqEx3Progress && (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 tabular-nums whitespace-nowrap">
                      <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                      {quadraticEqEx3Progress.isComplete
                        ? 'Ex 3 Complete'
                        : `Ex 3: ${quadraticEqEx3Progress.solvedCount}/${quadraticEqEx3Progress.totalQuestions} solved`}
                    </span>
                  )}
                  {showQuadraticEqEx4Progress && quadraticEqEx4Progress && (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 tabular-nums whitespace-nowrap">
                      <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                      {quadraticEqEx4Progress.isComplete
                        ? 'Ex 4 Complete'
                        : `Ex 4: ${quadraticEqEx4Progress.solvedCount}/${quadraticEqEx4Progress.totalQuestions} solved`}
                    </span>
                  )}
                  {showQuadraticEqEx5Progress && quadraticEqEx5Progress && (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 tabular-nums whitespace-nowrap">
                      <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                      {quadraticEqEx5Progress.isComplete
                        ? 'Ex 5 Complete'
                        : `Ex 5: ${quadraticEqEx5Progress.solvedCount}/${quadraticEqEx5Progress.totalQuestions} solved`}
                    </span>
                  )}
                  {showArithmeticProgEx1Progress && arithmeticProgEx1Progress && (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 tabular-nums whitespace-nowrap">
                      <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                      {arithmeticProgEx1Progress.isComplete
                        ? 'Ex 1 Complete'
                        : `Ex 1: ${arithmeticProgEx1Progress.solvedCount}/${arithmeticProgEx1Progress.totalQuestions} solved`}
                    </span>
                  )}
                  {showArithmeticProgEx2Progress && arithmeticProgEx2Progress && (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 tabular-nums whitespace-nowrap">
                      <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                      {arithmeticProgEx2Progress.isComplete
                        ? 'Ex 2 Complete'
                        : `Ex 2: ${arithmeticProgEx2Progress.solvedCount}/${arithmeticProgEx2Progress.totalQuestions} solved`}
                    </span>
                  )}
                  {showArithmeticProgEx3Progress && arithmeticProgEx3Progress && (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 tabular-nums whitespace-nowrap">
                      <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                      {arithmeticProgEx3Progress.isComplete
                        ? 'Ex 3 Complete'
                        : `Ex 3: ${arithmeticProgEx3Progress.solvedCount}/${arithmeticProgEx3Progress.totalQuestions} solved`}
                    </span>
                  )}
                  {showRatioPropEx1Progress && ratioPropEx1Progress && (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 tabular-nums whitespace-nowrap">
                      <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                      {ratioPropEx1Progress.isComplete
                        ? 'Ex 1 Complete'
                        : `Ex 1: ${ratioPropEx1Progress.solvedCount}/${ratioPropEx1Progress.totalQuestions} solved`}
                    </span>
                  )}
                  {showRatioPropEx2Progress && ratioPropEx2Progress && (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 tabular-nums whitespace-nowrap">
                      <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                      {ratioPropEx2Progress.isComplete
                        ? 'Ex 2 Complete'
                        : `Ex 2: ${ratioPropEx2Progress.solvedCount}/${ratioPropEx2Progress.totalQuestions} solved`}
                    </span>
                  )}
                  {showRatioPropEx3Progress && ratioPropEx3Progress && (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 tabular-nums whitespace-nowrap">
                      <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                      {ratioPropEx3Progress.isComplete
                        ? 'Ex 3 Complete'
                        : `Ex 3: ${ratioPropEx3Progress.solvedCount}/${ratioPropEx3Progress.totalQuestions} solved`}
                    </span>
                  )}
                  {showCoordGeomEx1Progress && coordGeomEx1Progress && (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 tabular-nums whitespace-nowrap">
                      <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                      {coordGeomEx1Progress.isComplete
                        ? 'Ex 1 Complete'
                        : `Ex 1: ${coordGeomEx1Progress.solvedCount}/${coordGeomEx1Progress.totalQuestions} solved`}
                    </span>
                  )}
                  {showCoordGeomEx2Progress && coordGeomEx2Progress && (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 tabular-nums whitespace-nowrap">
                      <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                      {coordGeomEx2Progress.isComplete
                        ? 'Ex 2 Complete'
                        : `Ex 2: ${coordGeomEx2Progress.solvedCount}/${coordGeomEx2Progress.totalQuestions} solved`}
                    </span>
                  )}
                  {showCoordGeomEx3Progress && coordGeomEx3Progress && (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 tabular-nums whitespace-nowrap">
                      <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                      {coordGeomEx3Progress.isComplete
                        ? 'Ex 3 Complete'
                        : `Ex 3: ${coordGeomEx3Progress.solvedCount}/${coordGeomEx3Progress.totalQuestions} solved`}
                    </span>
                  )}
                  {showGraphsEx1Progress && graphsEx1Progress && (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 tabular-nums whitespace-nowrap">
                      <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                      {graphsEx1Progress.isComplete
                        ? 'Ex 1 Complete'
                        : `Ex 1: ${graphsEx1Progress.solvedCount}/${graphsEx1Progress.totalQuestions} solved`}
                    </span>
                  )}
                  {showBankingTaxEx1Progress && bankingTaxEx1Progress && (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 tabular-nums whitespace-nowrap">
                      <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                      {bankingTaxEx1Progress.isComplete
                        ? 'Ex 1 Complete'
                        : `Ex 1: ${bankingTaxEx1Progress.solvedCount}/${bankingTaxEx1Progress.totalQuestions} solved`}
                    </span>
                  )}
                  {showBankingTaxEx2Progress && bankingTaxEx2Progress && (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 tabular-nums whitespace-nowrap">
                      <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                      {bankingTaxEx2Progress.isComplete
                        ? 'Ex 2 Complete'
                        : `Ex 2: ${bankingTaxEx2Progress.solvedCount}/${bankingTaxEx2Progress.totalQuestions} solved`}
                    </span>
                  )}
                  {showTrigoEx1Progress && trigoEx1Progress && (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 tabular-nums whitespace-nowrap">
                      <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                      {trigoEx1Progress.isComplete
                        ? 'Ex 1 Complete'
                        : `Ex 1: ${trigoEx1Progress.solvedCount}/${trigoEx1Progress.totalQuestions} solved`}
                    </span>
                  )}
                  {showTrigoEx2Progress && trigoEx2Progress && (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 tabular-nums whitespace-nowrap">
                      <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                      {trigoEx2Progress.isComplete
                        ? 'Ex 2 Complete'
                        : `Ex 2: ${trigoEx2Progress.solvedCount}/${trigoEx2Progress.totalQuestions} solved`}
                    </span>
                  )}
                  {showTrigoEx3Progress && trigoEx3Progress && (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 tabular-nums whitespace-nowrap">
                      <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                      {trigoEx3Progress.isComplete
                        ? 'Ex 3 Complete'
                        : `Ex 3: ${trigoEx3Progress.solvedCount}/${trigoEx3Progress.totalQuestions} solved`}
                    </span>
                  )}
                  {showHeightDistEx1Progress && heightDistEx1Progress && (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 tabular-nums whitespace-nowrap">
                      <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                      {heightDistEx1Progress.isComplete
                        ? 'Ex 1 Complete'
                        : `Ex 1: ${heightDistEx1Progress.solvedCount}/${heightDistEx1Progress.totalQuestions} solved`}
                    </span>
                  )}
                  {showSimilarityEx1Progress && similarityEx1Progress && (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 tabular-nums whitespace-nowrap">
                      <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                      {similarityEx1Progress.isComplete
                        ? 'Ex 1 Complete'
                        : `Ex 1: ${similarityEx1Progress.solvedCount}/${similarityEx1Progress.totalQuestions} solved`}
                    </span>
                  )}
                  {showSimilarityEx2Progress && similarityEx2Progress && (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 tabular-nums whitespace-nowrap">
                      <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                      {similarityEx2Progress.isComplete
                        ? 'Ex 2 Complete'
                        : `Ex 2: ${similarityEx2Progress.solvedCount}/${similarityEx2Progress.totalQuestions} solved`}
                    </span>
                  )}
                  {showSimilarityEx3Progress && similarityEx3Progress && (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 tabular-nums whitespace-nowrap">
                      <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                      {similarityEx3Progress.isComplete
                        ? 'Ex 3 Complete'
                        : `Ex 3: ${similarityEx3Progress.solvedCount}/${similarityEx3Progress.totalQuestions} solved`}
                    </span>
                  )}
                  {showSimilarityEx4Progress && similarityEx4Progress && (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 tabular-nums whitespace-nowrap">
                      <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                      {similarityEx4Progress.isComplete
                        ? 'Ex 4 Complete'
                        : `Ex 4: ${similarityEx4Progress.solvedCount}/${similarityEx4Progress.totalQuestions} solved`}
                    </span>
                  )}
                  {showSimilarityEx5Progress && similarityEx5Progress && (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 tabular-nums whitespace-nowrap">
                      <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                      {similarityEx5Progress.isComplete
                        ? 'Ex 5 Complete'
                        : `Ex 5: ${similarityEx5Progress.solvedCount}/${similarityEx5Progress.totalQuestions} solved`}
                    </span>
                  )}
                  {showCirclesEx1Progress && circlesEx1Progress && (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 tabular-nums whitespace-nowrap">
                      <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                      {circlesEx1Progress.isComplete
                        ? 'Ex 1 Complete'
                        : `Ex 1: ${circlesEx1Progress.solvedCount}/${circlesEx1Progress.totalQuestions} solved`}
                    </span>
                  )}
                  {showCirclesEx2Progress && circlesEx2Progress && (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 tabular-nums whitespace-nowrap">
                      <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                      {circlesEx2Progress.isComplete
                        ? 'Ex 2 Complete'
                        : `Ex 2: ${circlesEx2Progress.solvedCount}/${circlesEx2Progress.totalQuestions} solved`}
                    </span>
                  )}
                  {showCirclesEx3Progress && circlesEx3Progress && (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 tabular-nums whitespace-nowrap">
                      <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                      {circlesEx3Progress.isComplete
                        ? 'Ex 3 Complete'
                        : `Ex 3: ${circlesEx3Progress.solvedCount}/${circlesEx3Progress.totalQuestions} solved`}
                    </span>
                  )}
                  {showCirclesEx4Progress && circlesEx4Progress && (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 tabular-nums whitespace-nowrap">
                      <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                      {circlesEx4Progress.isComplete
                        ? 'Ex 4 Complete'
                        : `Ex 4: ${circlesEx4Progress.solvedCount}/${circlesEx4Progress.totalQuestions} solved`}
                    </span>
                  )}
                  {showCirclesEx5Progress && circlesEx5Progress && (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 tabular-nums whitespace-nowrap">
                      <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                      {circlesEx5Progress.isComplete
                        ? 'Ex 5 Complete'
                        : `Ex 5: ${circlesEx5Progress.solvedCount}/${circlesEx5Progress.totalQuestions} solved`}
                    </span>
                  )}
                  {showConstructionsEx1Progress && constructionsEx1Progress && (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 tabular-nums whitespace-nowrap">
                      <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                      {constructionsEx1Progress.isComplete
                        ? 'Ex 1 Complete'
                        : `Ex 1: ${constructionsEx1Progress.solvedCount}/${constructionsEx1Progress.totalQuestions} solved`}
                    </span>
                  )}
                  {showConstructionsEx2Progress && constructionsEx2Progress && (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 tabular-nums whitespace-nowrap">
                      <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                      {constructionsEx2Progress.isComplete
                        ? 'Ex 2 Complete'
                        : `Ex 2: ${constructionsEx2Progress.solvedCount}/${constructionsEx2Progress.totalQuestions} solved`}
                    </span>
                  )}
                  {showConstructionsEx3Progress && constructionsEx3Progress && (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 tabular-nums whitespace-nowrap">
                      <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                      {constructionsEx3Progress.isComplete
                        ? 'Ex 3 Complete'
                        : `Ex 3: ${constructionsEx3Progress.solvedCount}/${constructionsEx3Progress.totalQuestions} solved`}
                    </span>
                  )}
                  {showProofsEx1Progress && proofsEx1Progress && (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 tabular-nums whitespace-nowrap">
                      <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                      {proofsEx1Progress.isComplete
                        ? 'Ex 1 Complete'
                        : `Ex 1: ${proofsEx1Progress.solvedCount}/${proofsEx1Progress.totalQuestions} solved`}
                    </span>
                  )}
                  {showProofsEx2Progress && proofsEx2Progress && (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 tabular-nums whitespace-nowrap">
                      <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                      {proofsEx2Progress.isComplete
                        ? 'Ex 2 Complete'
                        : `Ex 2: ${proofsEx2Progress.solvedCount}/${proofsEx2Progress.totalQuestions} solved`}
                    </span>
                  )}
                  {showProofsEx3Progress && proofsEx3Progress && (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 tabular-nums whitespace-nowrap">
                      <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                      {proofsEx3Progress.isComplete
                        ? 'Ex 3 Complete'
                        : `Ex 3: ${proofsEx3Progress.solvedCount}/${proofsEx3Progress.totalQuestions} solved`}
                    </span>
                  )}
                  {showSolidsEx1Progress && solidsEx1Progress && (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 tabular-nums whitespace-nowrap">
                      <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                      {solidsEx1Progress.isComplete
                        ? 'Ex 1 Complete'
                        : `Ex 1: ${solidsEx1Progress.solvedCount}/${solidsEx1Progress.totalQuestions} solved`}
                    </span>
                  )}
                  {showSolidsEx2Progress && solidsEx2Progress && (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 tabular-nums whitespace-nowrap">
                      <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                      {solidsEx2Progress.isComplete
                        ? 'Ex 2 Complete'
                        : `Ex 2: ${solidsEx2Progress.solvedCount}/${solidsEx2Progress.totalQuestions} solved`}
                    </span>
                  )}
                  {showSolidsEx3Progress && solidsEx3Progress && (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 tabular-nums whitespace-nowrap">
                      <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                      {solidsEx3Progress.isComplete
                        ? 'Ex 3 Complete'
                        : `Ex 3: ${solidsEx3Progress.solvedCount}/${solidsEx3Progress.totalQuestions} solved`}
                    </span>
                  )}
                  {showSolidsEx4Progress && solidsEx4Progress && (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 tabular-nums whitespace-nowrap">
                      <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                      {solidsEx4Progress.isComplete
                        ? 'Ex 4 Complete'
                        : `Ex 4: ${solidsEx4Progress.solvedCount}/${solidsEx4Progress.totalQuestions} solved`}
                    </span>
                  )}
                  {showSolidsEx5Progress && solidsEx5Progress && (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 tabular-nums whitespace-nowrap">
                      <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                      {solidsEx5Progress.isComplete
                        ? 'Ex 5 Complete'
                        : `Ex 5: ${solidsEx5Progress.solvedCount}/${solidsEx5Progress.totalQuestions} solved`}
                    </span>
                  )}
                  {showDataAnalysisEx1Progress && dataAnalysisEx1Progress && (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 tabular-nums whitespace-nowrap">
                      <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                      {dataAnalysisEx1Progress.isComplete
                        ? 'Ex 1 Complete'
                        : `Ex 1: ${dataAnalysisEx1Progress.solvedCount}/${dataAnalysisEx1Progress.totalQuestions} solved`}
                    </span>
                  )}
                  {showDataAnalysisEx2Progress && dataAnalysisEx2Progress && (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 tabular-nums whitespace-nowrap">
                      <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                      {dataAnalysisEx2Progress.isComplete
                        ? 'Ex 2 Complete'
                        : `Ex 2: ${dataAnalysisEx2Progress.solvedCount}/${dataAnalysisEx2Progress.totalQuestions} solved`}
                    </span>
                  )}
                  <Badge variant="brand" size="sm">
                    {readiness.label}
                  </Badge>
                  <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-blue-600 group-hover:translate-x-0.5 transition-all hidden sm:block shrink-0" />
                </div>
              </button>
            );
          }

          // Coming Soon chapter: muted, non-interactive, no arrow so students never hit empty screens
          const comingSoonSubtitle =
            chapter.description === `Learn about ${chapter.name}.`
              ? 'Syllabus topic · Study material coming soon'
              : chapter.description;

          return (
            <div
              key={chapter.id}
              aria-disabled="true"
              className="w-full min-w-0 box-border bg-slate-50/75 border border-slate-200/75 rounded-xl p-3.5 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 cursor-default select-none"
            >
              <div className="flex items-start gap-3 sm:gap-4 min-w-0">
                <div className="w-10 h-10 rounded-xl bg-white border border-slate-200/90 flex items-center justify-center text-slate-500 font-mono tabular-nums text-sm font-semibold shrink-0">
                  {orderLabel}
                </div>
                <div className="min-w-0">
                  <h3 className="text-sm font-semibold text-slate-700 tracking-tight">
                    {displayTitle}
                  </h3>
                  <p className="text-xs text-slate-500 mt-1 line-clamp-1">
                    {comingSoonSubtitle}
                  </p>
                </div>
              </div>

              <div className="flex items-center shrink-0 self-start sm:self-center">
                <Badge variant="neutral" size="sm">
                  {readiness.label}
                </Badge>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
