const fs = require('fs');

const fixView = (path, find, replace) => {
  let content = fs.readFileSync(path, 'utf8');
  // Need to import useUserPreferences if not there
  if (!content.includes('useUserPreferences')) {
    content = content.replace("import { useClassesState }", "import { useClassesState } from './ClassesStateContext';\nimport { useUserPreferences } from '../../context/UserPreferencesContext';\n//");
    content = content.replace(/\/\/.*?\n/, '');
  }
  
  // Need to extract board
  if (!content.includes('const { board }')) {
    content = content.replace('const { ', 'const { board } = useUserPreferences();\n  const { ');
  }
  
  // Update the fetch call
  content = content.replace(find, replace);
  
  // Add board to dependency array
  content = content.replace(/\]\);\n\n  if \(!/g, ', board]);\n\n  if (!'); // Hacky but usually works for our patterns. Let's do it safer.
  content = content.replace(/\[selected([^\]]+)\]\)/g, '[selected$1, board])');
  content = content.replace(/\[\]\)/g, '[board])');
  
  fs.writeFileSync(path, content, 'utf8');
};

fixView(
  'src/views/classes/GradesView.tsx',
  'fetchGrades()',
  'fetchGrades(board)'
);

fixView(
  'src/views/classes/SubjectsView.tsx',
  'fetchSubjectsByGrade(selectedGrade.id, selectedStream || undefined)',
  'fetchSubjectsByGrade(selectedGrade.id, board, selectedStream || undefined)'
);

fixView(
  'src/views/classes/ChaptersView.tsx',
  'fetchChaptersBySubject(selectedSubject.id, selectedSubject.name, selectedSubject.totalChapters)',
  'fetchChaptersBySubject(selectedSubject.id, selectedSubject.name, board, selectedSubject.totalChapters)'
);

fixView(
  'src/views/classes/TopicsView.tsx',
  'fetchTopicsByChapter(selectedChapter.id, selectedChapter.name, selectedChapter.totalTopics)',
  'fetchTopicsByChapter(selectedChapter.id, selectedChapter.name, board, selectedChapter.totalTopics)'
);

fixView(
  'src/views/classes/LessonView.tsx',
  'fetchLessonByTopic(selectedTopic.id, selectedTopic.name)',
  'fetchLessonByTopic(selectedTopic.id, selectedTopic.name, board)'
);

let lessonContent = fs.readFileSync('src/views/classes/LessonView.tsx', 'utf8');
lessonContent = lessonContent.replace(
  'fetchTopicsByChapter(selectedChapter.id, selectedChapter.name, selectedChapter.totalTopics)',
  'fetchTopicsByChapter(selectedChapter.id, selectedChapter.name, board, selectedChapter.totalTopics)'
);
fs.writeFileSync('src/views/classes/LessonView.tsx', lessonContent, 'utf8');
