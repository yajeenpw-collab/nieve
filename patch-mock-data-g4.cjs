const fs = require('fs');
let content = fs.readFileSync('src/data/mockAcademicData.ts', 'utf8');

// 1. Add Import
if (!content.includes('cgbseClass4Subjects')) {
  content = content.replace(
    "import { cgbseClass5Subjects, cgbseClass5Chapters } from './cgbseClass5Data';", 
    "import { cgbseClass4Subjects, cgbseClass4Chapters } from './cgbseClass4Data';\nimport { cgbseClass5Subjects, cgbseClass5Chapters } from './cgbseClass5Data';"
  );
}

// 2. Add g4 Subjects Block
const g4SubjectBlock = `
    if (board === 'cgbse' && originalGradeId === 'g4') {
      return resolve(cgbseClass4Subjects);
    }
    if (board === 'cbse' && originalGradeId === 'g4') {
      return resolve([]); // Empty state for CBSE Class 4
    }
`;
if (!content.includes("originalGradeId === 'g4'")) {
  content = content.replace(
    "if (board === 'cgbse' && originalGradeId === 'g5')", 
    g4SubjectBlock + "    if (board === 'cgbse' && originalGradeId === 'g5')"
  );
}

// 3. Add g4 Chapters Block
const g4ChapterBlock = `
    if (board === 'cgbse' && cgbseClass4Chapters[subjectId]) {
      const chapterNames = cgbseClass4Chapters[subjectId];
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
if (!content.includes("cgbseClass4Chapters[subjectId]")) {
  content = content.replace(
    "if (board === 'cgbse' && cgbseClass5Chapters[subjectId])", 
    g4ChapterBlock + "    if (board === 'cgbse' && cgbseClass5Chapters[subjectId])"
  );
}

fs.writeFileSync('src/data/mockAcademicData.ts', content, 'utf8');
