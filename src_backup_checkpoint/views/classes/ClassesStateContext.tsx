import React, { createContext, useContext, useState, useEffect, useRef } from 'react';
import { Grade, Subject, Chapter, Topic, Lesson, Stream } from '../../types/academic';
import { useUserPreferences } from '../../context/UserPreferencesContext';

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
}

const ClassesStateContext = createContext<ClassesStateContextType | undefined>(undefined);

export const ClassesStateProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [selectedGrade, setSelectedGrade] = useState<Grade | null>(null);
  const [selectedStream, setSelectedStream] = useState<Stream | null>(null);
  const [selectedSubject, setSelectedSubject] = useState<Subject | null>(null);
  const [selectedChapter, setSelectedChapter] = useState<Chapter | null>(null);
  const [selectedTopic, setSelectedTopic] = useState<Topic | null>(null);
  const [selectedLesson, setSelectedLesson] = useState<Lesson | null>(null);

  const { board, myClass, setMyClass } = useUserPreferences();
  const prevBoardRef = useRef(board);

  // Handle board switches globally
  useEffect(() => {
    if (board !== prevBoardRef.current) {
      const oldBoard = prevBoardRef.current;
      
      // Update My Class if it matches the old board
      if (myClass && myClass.id.startsWith(oldBoard)) {
        setMyClass({
          ...myClass,
          id: myClass.id.replace(oldBoard, board)
        });
      }

      // Update current classes drill-down states
      if (selectedGrade) setSelectedGrade({ ...selectedGrade, id: selectedGrade.id.replace(oldBoard, board) });
      if (selectedSubject) setSelectedSubject({ ...selectedSubject, id: selectedSubject.id.replace(oldBoard, board), gradeId: selectedSubject.gradeId.replace(oldBoard, board) });
      if (selectedChapter) setSelectedChapter({ ...selectedChapter, id: selectedChapter.id.replace(oldBoard, board), subjectId: selectedChapter.subjectId.replace(oldBoard, board) });
      if (selectedTopic) setSelectedTopic({ ...selectedTopic, id: selectedTopic.id.replace(oldBoard, board), chapterId: selectedTopic.chapterId.replace(oldBoard, board) });
      if (selectedLesson) setSelectedLesson({ ...selectedLesson, id: selectedLesson.id.replace(oldBoard, board), topicId: selectedLesson.topicId.replace(oldBoard, board) });
      
      prevBoardRef.current = board;
    }
  }, [board, myClass, setMyClass, selectedGrade, selectedSubject, selectedChapter, selectedTopic, selectedLesson]);

  // When a higher level changes, reset the lower levels
  useEffect(() => {
    if (!selectedGrade) {
      setSelectedStream(null);
      setSelectedSubject(null);
    } else if (selectedGrade.group !== 'higher-secondary') {
      setSelectedStream(null);
    }
  }, [selectedGrade]);

  useEffect(() => {
    if (selectedGrade?.group === 'higher-secondary' && !selectedStream) {
      setSelectedSubject(null);
    }
  }, [selectedStream, selectedGrade]);

  useEffect(() => {
    if (!selectedSubject) {
      setSelectedChapter(null);
    }
  }, [selectedSubject]);

  useEffect(() => {
    if (!selectedChapter) {
      setSelectedTopic(null);
    }
  }, [selectedChapter]);

  useEffect(() => {
    if (!selectedTopic) {
      setSelectedLesson(null);
    }
  }, [selectedTopic]);

  const resetToGrade = () => {
    setSelectedStream(null);
    setSelectedSubject(null);
    setSelectedChapter(null);
    setSelectedTopic(null);
    setSelectedLesson(null);
  };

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

