import React, { useEffect, useState } from 'react';
import { Lesson, Topic } from '../../types/academic';
import { fetchLessonByTopic, fetchTopicsByChapter } from '../../data/mockAcademicData';
import { useClassesState } from './ClassesStateContext';
import { useUserPreferences } from '../../context/UserPreferencesContext';
import { Card } from '../../components/ui/Card';
import { EmptyState } from '../../components/ui/EmptyState';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { Loader2, FileText, CheckCircle2, Clock, PlayCircle, BookOpen, Lightbulb, Image as ImageIcon, CheckSquare, Target, ArrowLeft, ArrowRight, BrainCircuit, Pencil, AlertCircle } from 'lucide-react';
import ReactMarkdown from 'react-markdown';

export const LessonView: React.FC = () => {
  const { board } = useUserPreferences();
  const { selectedTopic, setSelectedTopic, selectedChapter } = useClassesState();
  const [lesson, setLesson] = useState<Lesson | null>(null);
  const [topics, setTopics] = useState<Topic[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [retryTick, setRetryTick] = useState(0);
  const [isCompleted, setIsCompleted] = useState(false);

  useEffect(() => {
    if (!selectedTopic) return;

    let active = true;
    setIsCompleted(false); // reset completion state when topic changes

    const loadData = async () => {
      setLoading(true);
      setError(null);
      try {
        const [lessonData, topicsData] = await Promise.all([
          fetchLessonByTopic(selectedTopic.id, selectedTopic.name, board),
          selectedChapter
            ? fetchTopicsByChapter(
                selectedChapter.id,
                selectedChapter.name,
                board,
                selectedChapter.totalTopics
              )
            : Promise.resolve([]),
        ]);
        if (active) {
          setLesson(lessonData);
          setTopics(topicsData.sort((a, b) => a.order - b.order));
        }
      } catch (err) {
        console.error('Failed to load lesson data', err);
        if (active) {
          setError(`Unable to load lesson content for ${selectedTopic.name}. Please try again.`);
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };
    loadData();
    return () => {
      active = false;
    };
  }, [selectedTopic, selectedChapter, board, retryTick]);

  if (!selectedTopic) return null;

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
        title="Could not load lesson"
        description={error}
        icon={<AlertCircle className="w-6 h-6 text-rose-600" />}
        actionLabel="Try Again"
        onAction={() => setRetryTick((t) => t + 1)}
      />
    );
  }

  if (!lesson) {
    return (
      <EmptyState
        title="Lesson content not found"
        description={`We could not load the content for ${selectedTopic.name}. Please check back later.`}
        icon={<FileText className="w-6 h-6" />}
        actionLabel="Go Back"
        onAction={() => setSelectedTopic(null)}
      />
    );
  }

  const currentIndex = topics.findIndex(t => t.id === selectedTopic.id);
  const prevTopic = currentIndex > 0 ? topics[currentIndex - 1] : null;
  const nextTopic = currentIndex !== -1 && currentIndex < topics.length - 1 ? topics[currentIndex + 1] : null;

  return (
    <div className="space-y-8 pb-10">
      {/* 1. Lesson Header (Title, Estimated Time, Progress State) */}
      <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight mb-3">
            {lesson.title}
          </h1>
          <div className="flex flex-wrap items-center gap-3">
            <Badge variant="neutral">
              <Clock className="w-3.5 h-3.5 mr-1.5 text-slate-500" />
              {selectedTopic.durationMinutes} min read
            </Badge>
            <Badge variant={isCompleted ? 'brand' : 'neutral'} className={isCompleted ? 'bg-green-50 text-green-700 border-green-200' : ''}>
              {isCompleted ? (
                <><CheckCircle2 className="w-3.5 h-3.5 mr-1.5" /> Completed</>
              ) : (
                <><Target className="w-3.5 h-3.5 mr-1.5 text-slate-500" /> In Progress</>
              )}
            </Badge>
            <Badge variant="neutral" className="capitalize">
              {selectedTopic.type === 'video' ? <PlayCircle className="w-3.5 h-3.5 mr-1.5 text-slate-500" /> : 
               selectedTopic.type === 'interactive' ? <BrainCircuit className="w-3.5 h-3.5 mr-1.5 text-slate-500" /> :
               <BookOpen className="w-3.5 h-3.5 mr-1.5 text-slate-500" />}
              {selectedTopic.type} Lesson
            </Badge>
          </div>
        </div>
      </div>

      {/* 2. Video Placeholder */}
      {lesson.videoUrl && selectedTopic.type === 'video' && (
        <Card padding="none" className="overflow-hidden bg-slate-900 border-none rounded-2xl shadow-sm">
          <div className="relative w-full aspect-video flex flex-col items-center justify-center text-white/60 space-y-4">
            <div className="w-16 h-16 rounded-full bg-white/10 flex items-center justify-center border border-white/20 backdrop-blur-sm cursor-pointer hover:bg-white/20 transition-colors">
               <PlayCircle className="w-8 h-8 text-white ml-1" />
            </div>
            <span className="text-sm font-medium tracking-wide">Video Player Placeholder</span>
          </div>
        </Card>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Main Content Column */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Learning Objectives */}
          <Card padding="md" className="bg-blue-50/50 border-blue-100 shadow-sm">
            <div className="flex items-center gap-2 mb-3">
              <Target className="w-5 h-5 text-blue-600" />
              <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider">Learning Objectives</h3>
            </div>
            <ul className="space-y-2">
              <li className="flex items-start gap-2 text-sm text-slate-700">
                <CheckCircle2 className="w-4 h-4 text-blue-500 shrink-0 mt-0.5" />
                <span>Understand the core principles behind the topic and foundational definitions.</span>
              </li>
              <li className="flex items-start gap-2 text-sm text-slate-700">
                <CheckCircle2 className="w-4 h-4 text-blue-500 shrink-0 mt-0.5" />
                <span>Apply formulas and concepts to practical examples effectively.</span>
              </li>
              <li className="flex items-start gap-2 text-sm text-slate-700">
                <CheckCircle2 className="w-4 h-4 text-blue-500 shrink-0 mt-0.5" />
                <span>Prepare for upcoming assessments through guided practice and quizzes.</span>
              </li>
            </ul>
          </Card>

          {/* Main Markdown Content */}
          <Card padding="lg" className="prose prose-slate prose-blue max-w-none prose-headings:tracking-tight prose-a:text-blue-600 hover:prose-a:text-blue-700 shadow-sm">
            <div className="markdown-body">
              <ReactMarkdown>{lesson.content}</ReactMarkdown>
            </div>
          </Card>

          {/* Examples Block */}
          <Card padding="lg" className="border-slate-200 shadow-sm">
            <div className="flex items-center gap-2 mb-4">
              <Lightbulb className="w-5 h-5 text-amber-500" />
              <h3 className="font-bold text-slate-900">Guided Example</h3>
            </div>
            <div className="bg-slate-50 p-4 sm:p-5 rounded-xl border border-slate-100 text-sm text-slate-700 space-y-3">
              <p><strong>Scenario:</strong> Applying the newly learned theorem in a real-world context.</p>
              <div className="pl-4 border-l-2 border-amber-200 space-y-2">
                <p><strong>Step 1:</strong> Identify the given variables and constraints.</p>
                <p><strong>Step 2:</strong> Formulate the equation using the core principle.</p>
                <p><strong>Step 3:</strong> Solve and verify the result against expected outcomes.</p>
              </div>
            </div>
          </Card>

        </div>

        {/* Sidebar / Auxiliary Content */}
        <div className="space-y-6">
          
          {/* Key Concepts */}
          <Card padding="md" className="bg-slate-50 border-slate-200 shadow-sm">
            <div className="flex items-center gap-2 mb-3">
              <BookOpen className="w-5 h-5 text-indigo-600" />
              <h3 className="font-bold text-slate-900">Key Concepts</h3>
            </div>
            <div className="space-y-3">
              <div className="text-sm">
                <span className="font-semibold text-slate-900 block">Foundational Axiom</span>
                <span className="text-slate-600">The primary rule establishing the framework.</span>
              </div>
              <div className="text-sm">
                <span className="font-semibold text-slate-900 block">Derivative Principle</span>
                <span className="text-slate-600">How the axiom applies to complex edge cases.</span>
              </div>
            </div>
          </Card>

          {/* Visual Diagram Placeholder */}
          <Card padding="md" className="border-slate-200 shadow-sm">
            <div className="flex items-center gap-2 mb-3">
              <ImageIcon className="w-5 h-5 text-emerald-600" />
              <h3 className="font-bold text-slate-900">Visual Diagram</h3>
            </div>
            <div className="w-full aspect-video bg-slate-100 rounded-lg border border-slate-200 border-dashed flex flex-col items-center justify-center text-slate-400">
              <ImageIcon className="w-8 h-8 mb-2 opacity-50" />
              <span className="text-xs font-medium uppercase tracking-wider">Interactive Diagram</span>
            </div>
          </Card>

          {/* Practice & Quiz Actions */}
          <Card padding="md" className="border-slate-200 shadow-sm">
            <h3 className="font-bold text-slate-900 mb-4">Assess Your Knowledge</h3>
            <div className="space-y-3">
              <Button variant="outline" className="w-full justify-start text-left h-auto py-3 px-4" leftIcon={<Pencil className="w-4 h-4 text-slate-500" />}>
                <div className="flex flex-col items-start ml-2">
                  <span className="font-semibold">Practice Questions</span>
                  <span className="text-[11px] text-slate-500 font-normal">10 targeted exercises</span>
                </div>
              </Button>
              <Button variant="outline" className="w-full justify-start text-left h-auto py-3 px-4" leftIcon={<CheckSquare className="w-4 h-4 text-slate-500" />}>
                <div className="flex flex-col items-start ml-2">
                  <span className="font-semibold">Take Topic Quiz</span>
                  <span className="text-[11px] text-slate-500 font-normal">5 mins • Graded</span>
                </div>
              </Button>
            </div>
          </Card>

        </div>
      </div>

      {/* Navigation (Prev / Next) & Completion */}
      <div className="pt-6 mt-2 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="w-full sm:w-1/3 flex justify-start">
          {prevTopic && (
            <Button 
              variant="ghost" 
              leftIcon={<ArrowLeft className="w-4 h-4" />}
              onClick={() => setSelectedTopic(prevTopic)}
              className="w-full sm:w-auto justify-start h-auto py-2"
            >
              <div className="flex flex-col items-start ml-1 text-left">
                <span className="text-[10px] font-bold uppercase text-slate-500 tracking-wider">Previous</span>
                <span className="text-sm font-semibold text-slate-700 truncate max-w-[150px]">{prevTopic.name}</span>
              </div>
            </Button>
          )}
        </div>

        <div className="w-full sm:w-1/3 flex justify-center">
          <Button 
            variant={isCompleted ? 'outline' : 'primary'}
            size="lg"
            leftIcon={<CheckCircle2 className="w-5 h-5" />}
            onClick={() => setIsCompleted(true)}
            className={isCompleted ? 'text-green-700 border-green-200 bg-green-50 hover:bg-green-100 w-full sm:w-auto shadow-sm' : 'w-full sm:w-auto shadow-sm shadow-blue-500/20'}
          >
            {isCompleted ? 'Completed' : 'Mark as Complete'}
          </Button>
        </div>

        <div className="w-full sm:w-1/3 flex justify-end">
          {nextTopic && (
            <Button 
              variant="ghost" 
              rightIcon={<ArrowRight className="w-4 h-4" />}
              onClick={() => setSelectedTopic(nextTopic)}
              className="w-full sm:w-auto justify-end h-auto py-2"
            >
              <div className="flex flex-col items-end mr-1 text-right">
                <span className="text-[10px] font-bold uppercase text-slate-500 tracking-wider">Next</span>
                <span className="text-sm font-semibold text-slate-700 truncate max-w-[150px]">{nextTopic.name}</span>
              </div>
            </Button>
          )}
        </div>
      </div>

    </div>
  );
};

