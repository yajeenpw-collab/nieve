const fs = require('fs');
let content = fs.readFileSync('src/data/mockAcademicData.ts', 'utf8');

// 1. Add Import
if (!content.includes('cgbseClass6Subjects')) {
  content = content.replace(
    "import { cgbseClass7Subjects, cgbseClass7Chapters } from './cgbseClass7Data';", 
    "import { cgbseClass6Subjects, cgbseClass6Chapters } from './cgbseClass6Data';\nimport { cgbseClass7Subjects, cgbseClass7Chapters } from './cgbseClass7Data';"
  );
}

// 2. Add g6 Subjects Block
const g6SubjectBlock = `
    if (board === 'cgbse' && originalGradeId === 'g6') {
      return resolve(cgbseClass6Subjects);
    }
    if (board === 'cbse' && originalGradeId === 'g6') {
      return resolve([]); // Empty state for CBSE Class 6
    }
`;
if (!content.includes("originalGradeId === 'g6'")) {
  content = content.replace(
    "if (board === 'cgbse' && originalGradeId === 'g7')", 
    g6SubjectBlock + "    if (board === 'cgbse' && originalGradeId === 'g7')"
  );
}

// 3. Add g6 Chapters Block
const g6ChapterBlock = `
    if (board === 'cgbse' && cgbseClass6Chapters[subjectId]) {
      const chapterNames = cgbseClass6Chapters[subjectId];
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
if (!content.includes("cgbseClass6Chapters[subjectId]")) {
  content = content.replace(
    "if (board === 'cgbse' && cgbseClass7Chapters[subjectId])", 
    g6ChapterBlock + "    if (board === 'cgbse' && cgbseClass7Chapters[subjectId])"
  );
}

fs.writeFileSync('src/data/mockAcademicData.ts', content, 'utf8');
