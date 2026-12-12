const fs = require('fs');
let content = fs.readFileSync('src/data/mockAcademicData.ts', 'utf8');

// 1. Add Import
if (!content.includes('cgbseClass3Subjects')) {
  content = content.replace(
    "import { cgbseClass4Subjects, cgbseClass4Chapters } from './cgbseClass4Data';", 
    "import { cgbseClass3Subjects, cgbseClass3Chapters } from './cgbseClass3Data';\nimport { cgbseClass4Subjects, cgbseClass4Chapters } from './cgbseClass4Data';"
  );
}

// 2. Add g3 Subjects Block
const g3SubjectBlock = `
    if (board === 'cgbse' && originalGradeId === 'g3') {
      return resolve(cgbseClass3Subjects);
    }
    if (board === 'cbse' && originalGradeId === 'g3') {
      return resolve([]); // Empty state for CBSE Class 3
    }
`;
if (!content.includes("originalGradeId === 'g3'")) {
  content = content.replace(
    "if (board === 'cgbse' && originalGradeId === 'g4')", 
    g3SubjectBlock + "    if (board === 'cgbse' && originalGradeId === 'g4')"
  );
}

// 3. Add g3 Chapters Block
const g3ChapterBlock = `
    if (board === 'cgbse' && cgbseClass3Chapters[subjectId]) {
      const chapterNames = cgbseClass3Chapters[subjectId];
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
if (!content.includes("cgbseClass3Chapters[subjectId]")) {
  content = content.replace(
    "if (board === 'cgbse' && cgbseClass4Chapters[subjectId])", 
    g3ChapterBlock + "    if (board === 'cgbse' && cgbseClass4Chapters[subjectId])"
  );
}

fs.writeFileSync('src/data/mockAcademicData.ts', content, 'utf8');
