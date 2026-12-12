import { Grade, Subject, Chapter, Topic, Lesson, Stream, GradeGroup } from '../types/academic';

export const mockGrades: Grade[] = [
  // Primary
  { id: 'g1', name: 'Class 1', description: 'Foundational learning and basic skills', level: 1, group: 'primary' },
  { id: 'g2', name: 'Class 2', description: 'Early childhood education', level: 2, group: 'primary' },
  { id: 'g3', name: 'Class 3', description: 'Primary cognitive development', level: 3, group: 'primary' },
  { id: 'g4', name: 'Class 4', description: 'Basic sciences and arithmetic', level: 4, group: 'primary' },
  { id: 'g5', name: 'Class 5', description: 'Transition to middle school concepts', level: 5, group: 'primary' },
  // Middle
  { id: 'g6', name: 'Class 6', description: 'Introduction to distinct sciences', level: 6, group: 'middle' },
  { id: 'g7', name: 'Class 7', description: 'Intermediate middle school', level: 7, group: 'middle' },
  { id: 'g8', name: 'Class 8', description: 'Pre-secondary foundational concepts', level: 8, group: 'middle' },
  // Secondary
  { id: 'g9', name: 'Class 9', description: 'Secondary foundation', level: 9, group: 'secondary' },
  { id: 'g10', name: 'Class 10', description: 'Secondary board examination year', level: 10, group: 'secondary' },
  // Higher Secondary
  { id: 'g11', name: 'Class 11', description: 'Higher secondary stream selection', level: 11, group: 'higher-secondary' },
  { id: 'g12', name: 'Class 12', description: 'Higher secondary board examination year', level: 12, group: 'higher-secondary' },
];

import { BoardType } from '../context/UserPreferencesContext';
import { cgbseClass10Subjects, cgbseClass10Chapters } from './cgbseClass10Data';
import { cgbseClass1Subjects, cgbseClass1Chapters } from './cgbseClass1Data';
import { cgbseClass2Subjects, cgbseClass2Chapters } from './cgbseClass2Data';
import { cgbseClass3Subjects, cgbseClass3Chapters } from './cgbseClass3Data';
import { cgbseClass4Subjects, cgbseClass4Chapters } from './cgbseClass4Data';
import { cgbseClass5Subjects, cgbseClass5Chapters } from './cgbseClass5Data';
import { cgbseClass6Subjects, cgbseClass6Chapters } from './cgbseClass6Data';
import { cgbseClass7Subjects, cgbseClass7Chapters } from './cgbseClass7Data';
import { cgbseClass8Subjects, cgbseClass8Chapters } from './cgbseClass8Data';
import { cgbseClass9Subjects, cgbseClass9Chapters } from './cgbseClass9Data';
import { cgbseClass11ScienceSubjects, cgbseClass11Chapters } from './cgbseClass11Data';
import { cgbseClass12ScienceSubjects, cgbseClass12Chapters } from './cgbseClass12Data';

export const fetchGrades = async (board: BoardType): Promise<Grade[]> => {
  return new Promise((resolve) => setTimeout(() => resolve(mockGrades.map(g => ({ ...g, id: `${board}-${g.id}` }))), 300));
};

export const fetchSubjectsByGrade = async (gradeId: string, board: BoardType, stream?: Stream): Promise<Subject[]> => {
  return new Promise((resolve) => setTimeout(() => {
    const originalGradeId = gradeId.replace(/^cgbse-|^cbse-/, "");
    const grade = mockGrades.find(g => g.id === originalGradeId);
    if (!grade) return resolve([]);

    let subjects: Subject[] = [];

    
    
    
    if (board === 'cgbse' && originalGradeId === 'g11' && stream === 'science') {
      return resolve(cgbseClass11ScienceSubjects);
    }


    if (board === 'cgbse' && originalGradeId === 'g12' && stream === 'science') {
      return resolve(cgbseClass12ScienceSubjects);
    }


    
    
    
    
    
    
    
    
    if (board === 'cgbse' && originalGradeId === 'g1') {
      return resolve(cgbseClass1Subjects);
    }
    if (board === 'cbse' && originalGradeId === 'g1') {
      return resolve([]); // Empty state for CBSE Class 1
    }
    if (board === 'cgbse' && originalGradeId === 'g2') {
      return resolve(cgbseClass2Subjects);
    }
    if (board === 'cbse' && originalGradeId === 'g2') {
      return resolve([]); // Empty state for CBSE Class 2
    }
    if (board === 'cgbse' && originalGradeId === 'g3') {
      return resolve(cgbseClass3Subjects);
    }
    if (board === 'cbse' && originalGradeId === 'g3') {
      return resolve([]); // Empty state for CBSE Class 3
    }
    if (board === 'cgbse' && originalGradeId === 'g4') {
      return resolve(cgbseClass4Subjects);
    }
    if (board === 'cbse' && originalGradeId === 'g4') {
      return resolve([]); // Empty state for CBSE Class 4
    }
    if (board === 'cgbse' && originalGradeId === 'g5') {
      return resolve(cgbseClass5Subjects);
    }
    if (board === 'cbse' && originalGradeId === 'g5') {
      return resolve([]); // Empty state for CBSE Class 5
    }
    if (board === 'cgbse' && originalGradeId === 'g6') {
      return resolve(cgbseClass6Subjects);
    }
    if (board === 'cbse' && originalGradeId === 'g6') {
      return resolve([]); // Empty state for CBSE Class 6
    }
    if (board === 'cgbse' && originalGradeId === 'g7') {
      return resolve(cgbseClass7Subjects);
    }
    if (board === 'cbse' && originalGradeId === 'g7') {
      return resolve([]); // Empty state for CBSE Class 7
    }
    if (board === 'cgbse' && originalGradeId === 'g8') {
      return resolve(cgbseClass8Subjects);
    }
    if (board === 'cbse' && originalGradeId === 'g8') {
      return resolve([]); // Empty state for CBSE Class 8
    }
    if (board === 'cgbse' && originalGradeId === 'g9') {
      return resolve(cgbseClass9Subjects);
    }
    if (board === 'cbse' && originalGradeId === 'g9') {
      return resolve([]); // Empty state for CBSE Class 9
    }
    if (board === 'cgbse' && originalGradeId === 'g10') {
      return resolve(cgbseClass10Subjects);
    }
    if (board === 'cbse' && originalGradeId === 'g10') {
      return resolve([]); // Empty state for CBSE Class 10
    }
    if (grade.group === 'primary') {
      subjects = [
        { id: `${gradeId}-math`, gradeId, name: 'Mathematics', description: 'Numbers, basic operations, and geometry.', iconName: 'Calculator', colorTheme: 'blue' as any, totalChapters: 8 },
        { id: `${gradeId}-eng`, gradeId, name: 'English', description: 'Reading, writing, and basic grammar.', iconName: 'BookText', colorTheme: 'indigo' as any, totalChapters: 10 },
        { id: `${gradeId}-hin`, gradeId, name: 'Hindi', description: 'Varnamala, matras, and simple stories.', iconName: 'Languages', colorTheme: 'rose' as any, totalChapters: 12 },
        { id: `${gradeId}-evs`, gradeId, name: 'Environmental Studies', description: 'Nature, surroundings, and basic health.', iconName: 'Leaf', colorTheme: 'emerald' as any, totalChapters: 6 },
      ];
    } else if (grade.group === 'middle') {
      subjects = [
        { id: `${gradeId}-math`, gradeId, name: 'Mathematics', description: 'Algebra basics, fractions, and data handling.', iconName: 'Calculator', colorTheme: 'blue' as any, totalChapters: 12 },
        { id: `${gradeId}-sci`, gradeId, name: 'Science', description: 'Physics, Chemistry, and Biology combined.', iconName: 'Microscope', colorTheme: 'emerald' as any, totalChapters: 14 },
        { id: `${gradeId}-sst`, gradeId, name: 'Social Science', description: 'History, Geography, and Civics.', iconName: 'Globe', colorTheme: 'amber' as any, totalChapters: 15 },
        { id: `${gradeId}-eng`, gradeId, name: 'English', description: 'Literature, advanced grammar, and writing.', iconName: 'BookText', colorTheme: 'indigo' as any, totalChapters: 10 },
        { id: `${gradeId}-hin`, gradeId, name: 'Hindi', description: 'Literature and Vyakaran.', iconName: 'Languages', colorTheme: 'rose' as any, totalChapters: 10 },
      ];
    } else if (grade.group === 'secondary') {
      subjects = [
        { id: `${gradeId}-math`, gradeId, name: 'Mathematics', description: 'Algebra, Geometry, Trigonometry, and Statistics.', iconName: 'Calculator', colorTheme: 'blue' as any, totalChapters: 15 },
        { id: `${gradeId}-sci`, gradeId, name: 'Science', description: 'Physics, Chemistry, and Biology fundamentals.', iconName: 'FlaskConical', colorTheme: 'emerald' as any, totalChapters: 16 },
        { id: `${gradeId}-sst`, gradeId, name: 'Social Science', description: 'India and the Contemporary World, Geography.', iconName: 'Globe', colorTheme: 'amber' as any, totalChapters: 18 },
        { id: `${gradeId}-eng`, gradeId, name: 'English', description: 'Literature, Grammar, and Composition.', iconName: 'BookText', colorTheme: 'indigo' as any, totalChapters: 12 },
        { id: `${gradeId}-hin`, gradeId, name: 'Hindi', description: 'Kshitij, Kritika, and Vyakaran.', iconName: 'Languages', colorTheme: 'rose' as any, totalChapters: 14 },
      ];
    } else if (grade.group === 'higher-secondary' && stream) {
      const common = [
        { id: `${gradeId}-${stream}-eng`, gradeId, name: 'English Core', description: 'Advanced literature and writing skills.', iconName: 'BookText', colorTheme: 'indigo' as any, totalChapters: 10, stream },
      ];
      if (stream === 'science') {
        subjects = [
          ...common,
          { id: `${gradeId}-${stream}-phy`, gradeId, name: 'Physics', description: 'Mechanics, electromagnetism, and optics.', iconName: 'Activity', colorTheme: 'blue' as any, totalChapters: 14, stream },
          { id: `${gradeId}-${stream}-chem`, gradeId, name: 'Chemistry', description: 'Physical, organic, and inorganic chemistry.', iconName: 'FlaskConical', colorTheme: 'emerald' as any, totalChapters: 12, stream },
          { id: `${gradeId}-${stream}-math`, gradeId, name: 'Mathematics', description: 'Calculus, algebra, and coordinate geometry.', iconName: 'Calculator', colorTheme: 'slate' as any, totalChapters: 13, stream },
          { id: `${gradeId}-${stream}-bio`, gradeId, name: 'Biology', description: 'Botany and Zoology.', iconName: 'Microscope', colorTheme: 'rose' as any, totalChapters: 16, stream },
        ];
      } else if (stream === 'commerce') {
        subjects = [
          ...common,
          { id: `${gradeId}-${stream}-acc`, gradeId, name: 'Accountancy', description: 'Financial accounting and analysis.', iconName: 'Calculator', colorTheme: 'blue' as any, totalChapters: 12, stream },
          { id: `${gradeId}-${stream}-bst`, gradeId, name: 'Business Studies', description: 'Management and business environment.', iconName: 'Briefcase', colorTheme: 'amber' as any, totalChapters: 10, stream },
          { id: `${gradeId}-${stream}-eco`, gradeId, name: 'Economics', description: 'Micro and macro economics.', iconName: 'TrendingUp', colorTheme: 'emerald' as any, totalChapters: 11, stream },
          { id: `${gradeId}-${stream}-math`, gradeId, name: 'Applied Mathematics', description: 'Commercial mathematics and statistics.', iconName: 'Activity', colorTheme: 'slate' as any, totalChapters: 10, stream },
        ];
      } else if (stream === 'humanities') {
        subjects = [
          ...common,
          { id: `${gradeId}-${stream}-his`, gradeId, name: 'History', description: 'World and Indian history.', iconName: 'Landmark', colorTheme: 'amber' as any, totalChapters: 12, stream },
          { id: `${gradeId}-${stream}-geo`, gradeId, name: 'Geography', description: 'Physical and human geography.', iconName: 'Globe', colorTheme: 'emerald' as any, totalChapters: 10, stream },
          { id: `${gradeId}-${stream}-pol`, gradeId, name: 'Political Science', description: 'Constitution and political theory.', iconName: 'Landmark', colorTheme: 'purple' as any, totalChapters: 14, stream },
          { id: `${gradeId}-${stream}-soc`, gradeId, name: 'Sociology', description: 'Society and social structure.', iconName: 'Palette', colorTheme: 'rose' as any, totalChapters: 8, stream },
        ];
      }
    }

    resolve(subjects);
  }, 400));
};

export const fetchChaptersBySubject = async (subjectId: string, subjectName: string, board: BoardType, totalChapters: number = 5): Promise<Chapter[]> => {
  return new Promise((resolve) => setTimeout(() => {
    
    
    
    if (board === 'cgbse' && cgbseClass11Chapters[subjectId]) {
      const chapterNames = cgbseClass11Chapters[subjectId];
      const chapters: Chapter[] = chapterNames.map((name, i) => ({
        id: `${subjectId}-c${i + 1}`,
        subjectId,
        name,
        description: `Learn about ${name}.`,
        order: i + 1,
        totalTopics: Math.floor(Math.random() * 3) + 3 // 3 to 5 topics
      }));
      return resolve(chapters);
    }
    if (board === 'cgbse' && cgbseClass12Chapters[subjectId]) {
      const chapterNames = cgbseClass12Chapters[subjectId];
      const chapters: Chapter[] = chapterNames.map((name, i) => ({
        id: `${subjectId}-c${i + 1}`,
        subjectId,
        name,
        description: `Learn about ${name}.`,
        order: i + 1,
        totalTopics: Math.floor(Math.random() * 3) + 3 // 3 to 5 topics
      }));
      return resolve(chapters);
    }
    
    
    
    
    
    
    
    
    if (board === 'cgbse' && cgbseClass1Chapters[subjectId]) {
      const chapterNames = cgbseClass1Chapters[subjectId];
      const chapters: Chapter[] = chapterNames.map((name, i) => ({
        id: `${subjectId}-c${i + 1}`,
        subjectId,
        name,
        description: `Learn about ${name}.`,
        order: i + 1,
        totalTopics: Math.floor(Math.random() * 3) + 3 // 3 to 5 topics
      }));
      return resolve(chapters);
    }
    if (board === 'cgbse' && cgbseClass2Chapters[subjectId]) {
      const chapterNames = cgbseClass2Chapters[subjectId];
      const chapters: Chapter[] = chapterNames.map((name, i) => ({
        id: `${subjectId}-c${i + 1}`,
        subjectId,
        name,
        description: `Learn about ${name}.`,
        order: i + 1,
        totalTopics: Math.floor(Math.random() * 3) + 3 // 3 to 5 topics
      }));
      return resolve(chapters);
    }
    if (board === 'cgbse' && cgbseClass3Chapters[subjectId]) {
      const chapterNames = cgbseClass3Chapters[subjectId];
      const chapters: Chapter[] = chapterNames.map((name, i) => ({
        id: `${subjectId}-c${i + 1}`,
        subjectId,
        name,
        description: `Learn about ${name}.`,
        order: i + 1,
        totalTopics: Math.floor(Math.random() * 3) + 3 // 3 to 5 topics
      }));
      return resolve(chapters);
    }
    if (board === 'cgbse' && cgbseClass4Chapters[subjectId]) {
      const chapterNames = cgbseClass4Chapters[subjectId];
      const chapters: Chapter[] = chapterNames.map((name, i) => ({
        id: `${subjectId}-c${i + 1}`,
        subjectId,
        name,
        description: `Learn about ${name}.`,
        order: i + 1,
        totalTopics: Math.floor(Math.random() * 3) + 3 // 3 to 5 topics
      }));
      return resolve(chapters);
    }
    if (board === 'cgbse' && cgbseClass5Chapters[subjectId]) {
      const chapterNames = cgbseClass5Chapters[subjectId];
      const chapters: Chapter[] = chapterNames.map((name, i) => ({
        id: `${subjectId}-c${i + 1}`,
        subjectId,
        name,
        description: `Learn about ${name}.`,
        order: i + 1,
        totalTopics: Math.floor(Math.random() * 3) + 3 // 3 to 5 topics
      }));
      return resolve(chapters);
    }
    if (board === 'cgbse' && cgbseClass6Chapters[subjectId]) {
      const chapterNames = cgbseClass6Chapters[subjectId];
      const chapters: Chapter[] = chapterNames.map((name, i) => ({
        id: `${subjectId}-c${i + 1}`,
        subjectId,
        name,
        description: `Learn about ${name}.`,
        order: i + 1,
        totalTopics: Math.floor(Math.random() * 3) + 3 // 3 to 5 topics
      }));
      return resolve(chapters);
    }
    if (board === 'cgbse' && cgbseClass7Chapters[subjectId]) {
      const chapterNames = cgbseClass7Chapters[subjectId];
      const chapters: Chapter[] = chapterNames.map((name, i) => ({
        id: `${subjectId}-c${i + 1}`,
        subjectId,
        name,
        description: `Learn about ${name}.`,
        order: i + 1,
        totalTopics: Math.floor(Math.random() * 3) + 3 // 3 to 5 topics
      }));
      return resolve(chapters);
    }
    if (board === 'cgbse' && cgbseClass8Chapters[subjectId]) {
      const chapterNames = cgbseClass8Chapters[subjectId];
      const chapters: Chapter[] = chapterNames.map((name, i) => ({
        id: `${subjectId}-c${i + 1}`,
        subjectId,
        name,
        description: `Learn about ${name}.`,
        order: i + 1,
        totalTopics: Math.floor(Math.random() * 3) + 3 // 3 to 5 topics
      }));
      return resolve(chapters);
    }
    if (board === 'cgbse' && cgbseClass9Chapters[subjectId]) {
      const chapterNames = cgbseClass9Chapters[subjectId];
      const chapters: Chapter[] = chapterNames.map((name, i) => ({
        id: `${subjectId}-c${i + 1}`,
        subjectId,
        name,
        description: `Learn about ${name}.`,
        order: i + 1,
        totalTopics: Math.floor(Math.random() * 3) + 3 // 3 to 5 topics
      }));
      return resolve(chapters);
    }
    if (board === 'cgbse' && cgbseClass10Chapters[subjectId]) {
      const chapterNames = cgbseClass10Chapters[subjectId];
      const chapters: Chapter[] = chapterNames.map((name, i) => {
        const isHinCh1 = subjectId === 'cgbse-g10-hin' && i === 0;
        return {
          id: `${subjectId}-c${i + 1}`,
          subjectId,
          name,
          description: isHinCh1 ? 'कवि: केदारनाथ अग्रवाल' : `Learn about ${name}.`,
          order: i + 1,
          totalTopics: isHinCh1 ? 4 : Math.floor(Math.random() * 3) + 3 // 4 sections for Ch 1, 3 to 5 for others
        };
      });
      return resolve(chapters);
    }
    // Dynamically generate chapters based on requested total
    const chapters: Chapter[] = Array.from({ length: totalChapters }).map((_, i) => ({
      id: `${subjectId}-c${i + 1}`,
      subjectId,
      name: `${subjectName} - Chapter ${i + 1}`,
      description: `Comprehensive study material and core principles for Chapter ${i + 1} of ${subjectName}.`,
      order: i + 1,
      totalTopics: Math.floor(Math.random() * 3) + 3 // 3 to 5 topics
    }));
    resolve(chapters);
  }, 300));
};

export const fetchTopicsByChapter = async (chapterId: string, chapterName: string, board: BoardType, totalTopics: number = 4): Promise<Topic[]> => {
  return new Promise((resolve) => setTimeout(() => {
    if (board === 'cgbse' && chapterId === 'cgbse-g10-hin-c1') {
      const cgbseHindiCh1Topics: Topic[] = [
        {
          id: 'cgbse-g10-hin-c1-t1',
          chapterId,
          name: 'अभ्यास के प्रश्न — पाठ से',
          description: 'पाठ्यपुस्तक अभ्यास के प्रश्न एवं उत्तर संरचना',
          order: 1,
          durationMinutes: 20,
          type: 'reading'
        },
        {
          id: 'cgbse-g10-hin-c1-t2',
          chapterId,
          name: 'पाठ से आगे',
          description: 'चिंतन एवं पाठ से आगे के प्रश्न एवं उत्तर संरचना',
          order: 2,
          durationMinutes: 15,
          type: 'reading'
        },
        {
          id: 'cgbse-g10-hin-c1-t3',
          chapterId,
          name: 'भाषा के बारे में',
          description: 'व्याकरण एवं भाषा-बोध के प्रश्न एवं उत्तर संरचना',
          order: 3,
          durationMinutes: 15,
          type: 'reading'
        },
        {
          id: 'cgbse-g10-hin-c1-t4',
          chapterId,
          name: 'परियोजना कार्य',
          description: 'परियोजना एवं गतिविधि संबंधी कार्य संरचना',
          order: 4,
          durationMinutes: 10,
          type: 'interactive'
        },
      ];
      return resolve(cgbseHindiCh1Topics);
    }
    const types: Array<'video' | 'reading' | 'interactive'> = ['video', 'reading', 'interactive', 'video', 'reading'];
    const topics: Topic[] = Array.from({ length: totalTopics }).map((_, i) => ({
      id: `${chapterId}-t${i + 1}`,
      chapterId,
      name: `Topic ${i + 1}: Core Concepts`,
      description: `In-depth exploration of Topic ${i + 1} from ${chapterName}.`,
      order: i + 1,
      durationMinutes: 10 + (i * 5),
      type: types[i % types.length]
    }));
    resolve(topics);
  }, 300));
};

export const fetchLessonByTopic = async (topicId: string, topicName: string, board: BoardType): Promise<Lesson | null> => {
  return new Promise((resolve) => setTimeout(() => {
    resolve({
      id: `${topicId}-lesson`,
      topicId,
      title: topicName,
      content: `
# ${topicName}

Welcome to this interactive lesson! This module provides a complete conceptual breakdown.

### Learning Objectives
1. Understand the core principles behind the topic.
2. Apply formulas and concepts to practical examples.
3. Prepare for upcoming assessments through guided practice.

### Core Concept Breakdown
When exploring this subject area, it is critical to focus on foundational definitions before moving to complex applications. This carefully structured curriculum ensures that a learner builds a robust academic baseline.

> **Key Insight**: Mastery requires consistent practice. Review the examples carefully.

### Practice Example
Here is a standardized example demonstrating the theory in action:
* **Step 1**: Identify the given variables.
* **Step 2**: Apply the relevant theorem or rule.
* **Step 3**: Conclude and verify the result.

Continue to the next module once you have thoroughly reviewed this material.
      `,
      videoUrl: 'https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ' // Safe generic placeholder
    });
  }, 400));
};
