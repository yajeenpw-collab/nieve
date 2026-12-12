export type GradeGroup = 'primary' | 'middle' | 'secondary' | 'higher-secondary';
export type Stream = 'science' | 'commerce' | 'humanities';

export interface Grade {
  id: string;
  name: string;
  description: string;
  level: number;
  group: GradeGroup;
}

export interface Subject {
  id: string;
  gradeId: string;
  name: string;
  description: string;
  iconName: string;
  colorTheme: 'blue' | 'indigo' | 'emerald' | 'amber' | 'rose' | 'purple' | 'slate';
  totalChapters: number;
  stream?: Stream;
}

export interface Chapter {
  id: string;
  subjectId: string;
  name: string;
  description: string;
  order: number;
  totalTopics: number;
}

export interface Topic {
  id: string;
  chapterId: string;
  name: string;
  description: string;
  order: number;
  durationMinutes: number;
  type: 'video' | 'reading' | 'interactive';
}

export interface Lesson {
  id: string;
  topicId: string;
  title: string;
  content: string;
  videoUrl?: string;
}

export interface QuestionSubPart {
  id: string;
  label: string; // e.g. '(क)', '(ख)'
  question: string;
  answer?: string;
}

export interface TextbookQuestion {
  id: string;
  questionNumber: number | string;
  question: string;
  answer?: string;
  subParts?: QuestionSubPart[];
}

export interface TextbookSection {
  id: string;
  title: string;
  order: number;
  description?: string;
  questions: TextbookQuestion[];
}

export interface ChapterTextbookContent {
  chapterId: string;
  chapterTitle: string;
  poet?: string;
  board: 'cgbse' | 'cbse';
  gradeId: string;
  subjectId: string;
  sections: TextbookSection[];
}
