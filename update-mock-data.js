const fs = require('fs');

let content = fs.readFileSync('src/data/mockAcademicData.ts', 'utf8');

// Update signatures
content = content.replace(
  'export const fetchGrades = async (): Promise<Grade[]> => {',
  `import { BoardType } from '../context/UserPreferencesContext';\n\nexport const fetchGrades = async (board: BoardType): Promise<Grade[]> => {`
);
content = content.replace(
  'export const fetchSubjectsByGrade = async (gradeId: string, stream?: Stream): Promise<Subject[]> => {',
  'export const fetchSubjectsByGrade = async (gradeId: string, board: BoardType, stream?: Stream): Promise<Subject[]> => {'
);
content = content.replace(
  'export const fetchChaptersBySubject = async (subjectId: string, subjectName: string, totalChapters: number = 5): Promise<Chapter[]> => {',
  'export const fetchChaptersBySubject = async (subjectId: string, subjectName: string, board: BoardType, totalChapters: number = 5): Promise<Chapter[]> => {'
);
content = content.replace(
  'export const fetchTopicsByChapter = async (chapterId: string, chapterName: string, totalTopics: number = 4): Promise<Topic[]> => {',
  'export const fetchTopicsByChapter = async (chapterId: string, chapterName: string, board: BoardType, totalTopics: number = 4): Promise<Topic[]> => {'
);
content = content.replace(
  'export const fetchLessonByTopic = async (topicId: string, topicName: string): Promise<Lesson | null> => {',
  'export const fetchLessonByTopic = async (topicId: string, topicName: string, board: BoardType): Promise<Lesson | null> => {'
);

// Map the mockGrades using board inside fetchGrades
content = content.replace(
  'resolve(mockGrades)',
  'resolve(mockGrades.map(g => ({ ...g, id: `${board}-${g.id}` })))'
);

// Update fetchSubjectsByGrade logic
// The gradeId parameter will now be like "cgbse-g10".
// Let's strip the board prefix to find the grade in mockGrades.
content = content.replace(
  'const grade = mockGrades.find(g => g.id === gradeId);',
  'const originalGradeId = gradeId.replace(`${board}-`, "");\n    const grade = mockGrades.find(g => g.id === originalGradeId);'
);

fs.writeFileSync('src/data/mockAcademicData.ts', content, 'utf8');
