const fs = require('fs');

let content = fs.readFileSync('src/data/mockAcademicData.ts', 'utf8');

// 1. Add Import
if (!content.includes('cgbseClass8Subjects')) {
  content = content.replace(
    "import { cgbseClass9Subjects, cgbseClass9Chapters } from './cgbseClass9Data';", 
    "import { cgbseClass8Subjects, cgbseClass8Chapters } from './cgbseClass8Data';\nimport { cgbseClass9Subjects, cgbseClass9Chapters } from './cgbseClass9Data';"
  );
}

// 2. Add g8 Subjects Block
const g8SubjectBlock = `
    if (board === 'cgbse' && originalGradeId === 'g8') {
      return resolve(cgbseClass8Subjects);
    }
    if (board === 'cbse' && originalGradeId === 'g8') {
      return resolve([]); // Empty state for CBSE Class 8
    }
`;
if (!content.includes("originalGradeId === 'g8'")) {
  content = content.replace(
    "if (board === 'cgbse' && originalGradeId === 'g9')", 
    g8SubjectBlock + "    if (board === 'cgbse' && originalGradeId === 'g9')"
  );
}

// 3. Add g8 Chapters Block
const g8ChapterBlock = `
    if (board === 'cgbse' && cgbseClass8Chapters[subjectId]) {
      const chapterNames = cgbseClass8Chapters[subjectId];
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
if (!content.includes("cgbseClass8Chapters[subjectId]")) {
  content = content.replace(
    "if (board === 'cgbse' && cgbseClass9Chapters[subjectId])", 
    g8ChapterBlock + "    if (board === 'cgbse' && cgbseClass9Chapters[subjectId])"
  );
}

fs.writeFileSync('src/data/mockAcademicData.ts', content, 'utf8');
