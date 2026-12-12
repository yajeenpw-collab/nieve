const fs = require('fs');

const fixView = (path) => {
  let content = fs.readFileSync(path, 'utf8');
  
  // Fix the useState bad replacement
  content = content.replace(/useState<([^>]+)>\(\[board\]\)/g, 'useState<$1>([])');
  content = content.replace(/setTopics\(useState<([^>]+)>\(\[board\]\)\)/g, 'setTopics([])'); // Just in case
  
  fs.writeFileSync(path, content, 'utf8');
};

fixView('src/views/classes/GradesView.tsx');
fixView('src/views/classes/SubjectsView.tsx');
fixView('src/views/classes/ChaptersView.tsx');
fixView('src/views/classes/TopicsView.tsx');
fixView('src/views/classes/LessonView.tsx');
