import React, { createContext, useContext, useState, useEffect, useRef, useCallback } from 'react';
import { Grade, Subject, Chapter, Topic, Lesson, Stream } from '../../types/academic';
import { BoardType, useUserPreferences } from '../../context/UserPreferencesContext';

export interface ClassesHistorySnapshot {
  board: BoardType;
  grade: Grade | null;
  stream: Stream | null;
  subject: Subject | null;
  chapter: Chapter | null;
  topic: Topic | null;
}

interface ClassesStateContextType {
  selectedGrade: Grade | null;
  setSelectedGrade: (grade: Grade | null) => void;
  selectedStream: Stream | null;
  setSelectedStream: (stream: Stream | null) => void;
  selectedSubject: Subject | null;
  setSelectedSubject: (subject: Subject | null) => void;
  selectedChapter: Chapter | null;
  setSelectedChapter: (chapter: Chapter | null) => void;
  selectedTopic: Topic | null;
  setSelectedTopic: (topic: Topic | null) => void;
  selectedLesson: Lesson | null;
  setSelectedLesson: (lesson: Lesson | null) => void;
  resetToGrade: () => void;
  restoreSnapshot: (snapshot: ClassesHistorySnapshot) => void;
}

const ClassesStateContext = createContext<ClassesStateContextType | undefined>(undefined);

export const ClassesStateProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [selectedGrade, setSelectedGradeState] = useState<Grade | null>(null);
  const [selectedStream, setSelectedStreamState] = useState<Stream | null>(null);
  const [selectedSubject, setSelectedSubjectState] = useState<Subject | null>(null);
  const [selectedChapter, setSelectedChapterState] = useState<Chapter | null>(null);
  const [selectedTopic, setSelectedTopicState] = useState<Topic | null>(null);
  const [selectedLesson, setSelectedLessonState] = useState<Lesson | null>(null);

  const { board } = useUserPreferences();
  const prevBoardRef = useRef(board);
  const selectedGradeIdRef = useRef<string | null>(null);
  const selectedStreamRef = useRef<Stream | null>(null);
  const selectedSubjectIdRef = useRef<string | null>(null);
  const selectedChapterIdRef = useRef<string | null>(null);
  const selectedTopicIdRef = useRef<string | null>(null);

  // Strictly isolate boards: reset all drill-down selections when switching boards
  useEffect(() => {
    if (board !== prevBoardRef.current) {
      prevBoardRef.current = board;
      selectedGradeIdRef.current = null;
      selectedStreamRef.current = null;
      selectedSubjectIdRef.current = null;
      selectedChapterIdRef.current = null;
      selectedTopicIdRef.current = null;
      setSelectedGradeState(null);
      setSelectedStreamState(null);
      setSelectedSubjectState(null);
      setSelectedChapterState(null);
      setSelectedTopicState(null);
      setSelectedLessonState(null);
    }
  }, [board]);

  const setSelectedGrade = useCallback((grade: Grade | null) => {
    const nextId = grade?.id ?? null;
    if (selectedGradeIdRef.current !== nextId) {
      selectedGradeIdRef.current = nextId;
      selectedStreamRef.current = null;
      selectedSubjectIdRef.current = null;
      selectedChapterIdRef.current = null;
      selectedTopicIdRef.current = null;
      setSelectedStreamState(null);
      setSelectedSubjectState(null);
      setSelectedChapterState(null);
      setSelectedTopicState(null);
      setSelectedLessonState(null);
    }
    setSelectedGradeState(grade);
  }, []);

  const setSelectedStream = useCallback((stream: Stream | null) => {
    if (selectedStreamRef.current !== stream) {
      selectedStreamRef.current = stream;
      selectedSubjectIdRef.current = null;
      selectedChapterIdRef.current = null;
      selectedTopicIdRef.current = null;
      setSelectedSubjectState(null);
      setSelectedChapterState(null);
      setSelectedTopicState(null);
      setSelectedLessonState(null);
    }
    setSelectedStreamState(stream);
  }, []);

  const setSelectedSubject = useCallback((subject: Subject | null) => {
    const nextId = subject?.id ?? null;
    if (selectedSubjectIdRef.current !== nextId) {
      selectedSubjectIdRef.current = nextId;
      selectedChapterIdRef.current = null;
      selectedTopicIdRef.current = null;
      setSelectedChapterState(null);
      setSelectedTopicState(null);
      setSelectedLessonState(null);
    }
    setSelectedSubjectState(subject);
  }, []);

  const setSelectedChapter = useCallback((chapter: Chapter | null) => {
    const nextId = chapter?.id ?? null;
    if (selectedChapterIdRef.current !== nextId) {
      selectedChapterIdRef.current = nextId;
      selectedTopicIdRef.current = null;
      setSelectedTopicState(null);
      setSelectedLessonState(null);
    }
    setSelectedChapterState(chapter);
  }, []);

  const setSelectedTopic = useCallback((topic: Topic | null) => {
    const nextId = topic?.id ?? null;
    if (selectedTopicIdRef.current !== nextId) {
      selectedTopicIdRef.current = nextId;
      setSelectedLessonState(null);
    }
    setSelectedTopicState(topic);
  }, []);

  const setSelectedLesson = useCallback((lesson: Lesson | null) => {
    setSelectedLessonState(lesson);
  }, []);

  const resetToGrade = useCallback(() => {
    selectedStreamRef.current = null;
    selectedSubjectIdRef.current = null;
    selectedChapterIdRef.current = null;
    selectedTopicIdRef.current = null;
    setSelectedStreamState(null);
    setSelectedSubjectState(null);
    setSelectedChapterState(null);
    setSelectedTopicState(null);
    setSelectedLessonState(null);
  }, []);

  const restoreSnapshot = useCallback((snapshot: ClassesHistorySnapshot) => {
    prevBoardRef.current = snapshot.board;
    selectedGradeIdRef.current = snapshot.grade?.id ?? null;
    selectedStreamRef.current = snapshot.stream;
    selectedSubjectIdRef.current = snapshot.subject?.id ?? null;
    selectedChapterIdRef.current = snapshot.chapter?.id ?? null;
    selectedTopicIdRef.current = snapshot.topic?.id ?? null;
    setSelectedGradeState(snapshot.grade);
    setSelectedStreamState(snapshot.stream);
    setSelectedSubjectState(snapshot.subject);
    setSelectedChapterState(snapshot.chapter);
    setSelectedTopicState(snapshot.topic);
    setSelectedLessonState(null);
  }, []);

  return (
    <ClassesStateContext.Provider
      value={{
        selectedGrade,
        setSelectedGrade,
        selectedStream,
        setSelectedStream,
        selectedSubject,
        setSelectedSubject,
        selectedChapter,
        setSelectedChapter,
        selectedTopic,
        setSelectedTopic,
        selectedLesson,
        setSelectedLesson,
        resetToGrade,
        restoreSnapshot,
      }}
    >
      {children}
    </ClassesStateContext.Provider>
  );
};

export const useClassesState = () => {
  const context = useContext(ClassesStateContext);
  if (!context) {
    throw new Error('useClassesState must be used within a ClassesStateProvider');
  }
  return context;
};
