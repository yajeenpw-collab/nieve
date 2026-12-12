const fs = require('fs');

let content = fs.readFileSync('src/data/mockAcademicData.ts', 'utf8');

// 1. Add Import
if (!content.includes('cgbseClass7Subjects')) {
  content = content.replace(
    "import { cgbseClass8Subjects, cgbseClass8Chapters } from './cgbseClass8Data';", 
    "import { cgbseClass7Subjects, cgbseClass7Chapters } from './cgbseClass7Data';\nimport { cgbseClass8Subjects, cgbseClass8Chapters } from './cgbseClass8Data';"
  );
}

// 2. Add g7 Subjects Block
const g7SubjectBlock = `
    if (board === 'cgbse' && originalGradeId === 'g7') {
      return resolve(cgbseClass7Subjects);
    }
    if (board === 'cbse' && originalGradeId === 'g7') {
      return resolve([]); // Empty state for CBSE Class 7
    }
`;
if (!content.includes("originalGradeId === 'g7'")) {
  content = content.replace(
    "if (board === 'cgbse' && originalGradeId === 'g8')", 
    g7SubjectBlock + "    if (board === 'cgbse' && originalGradeId === 'g8')"
  );
}

// 3. Add g7 Chapters Block
const g7ChapterBlock = `
    if (board === 'cgbse' && cgbseClass7Chapters[subjectId]) {
      const chapterNames = cgbseClass7Chapters[subjectId];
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
if (!content.includes("cgbseClass7Chapters[subjectId]")) {
  content = content.replace(
    "if (board === 'cgbse' && cgbseClass8Chapters[subjectId])", 
    g7ChapterBlock + "    if (board === 'cgbse' && cgbseClass8Chapters[subjectId])"
  );
}

fs.writeFileSync('src/data/mockAcademicData.ts', content, 'utf8');
