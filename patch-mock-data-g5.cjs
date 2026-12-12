const fs = require('fs');
let content = fs.readFileSync('src/data/mockAcademicData.ts', 'utf8');

// 1. Add Import
if (!content.includes('cgbseClass5Subjects')) {
  content = content.replace(
    "import { cgbseClass6Subjects, cgbseClass6Chapters } from './cgbseClass6Data';", 
    "import { cgbseClass5Subjects, cgbseClass5Chapters } from './cgbseClass5Data';\nimport { cgbseClass6Subjects, cgbseClass6Chapters } from './cgbseClass6Data';"
  );
}

// 2. Add g5 Subjects Block
const g5SubjectBlock = `
    if (board === 'cgbse' && originalGradeId === 'g5') {
      return resolve(cgbseClass5Subjects);
    }
    if (board === 'cbse' && originalGradeId === 'g5') {
      return resolve([]); // Empty state for CBSE Class 5
    }
`;
if (!content.includes("originalGradeId === 'g5'")) {
  content = content.replace(
    "if (board === 'cgbse' && originalGradeId === 'g6')", 
    g5SubjectBlock + "    if (board === 'cgbse' && originalGradeId === 'g6')"
  );
}

// 3. Add g5 Chapters Block
const g5ChapterBlock = `
    if (board === 'cgbse' && cgbseClass5Chapters[subjectId]) {
      const chapterNames = cgbseClass5Chapters[subjectId];
      const chapters: Chapter[] = chapterNames.map((name, i) => ({
        id: \`\${subjectId}-c\${i + 1}\`,
        subjectId,
        name,
        description: \`Learn about \${name}.\`,
        order: i + 1,
        totalTopics: Math.floor(Math.random() * 3) + 3 // 3 to 5 topics
      }));
      return resolve(chapters);
    }
`;
if (!content.includes("cgbseClass5Chapters[subjectId]")) {
  content = content.replace(
    "if (board === 'cgbse' && cgbseClass6Chapters[subjectId])", 
    g5ChapterBlock + "    if (board === 'cgbse' && cgbseClass6Chapters[subjectId])"
  );
}

fs.writeFileSync('src/data/mockAcademicData.ts', content, 'utf8');
