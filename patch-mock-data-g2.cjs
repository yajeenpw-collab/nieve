const fs = require('fs');
let content = fs.readFileSync('src/data/mockAcademicData.ts', 'utf8');

// 1. Add Import
if (!content.includes('cgbseClass2Subjects')) {
  content = content.replace(
    "import { cgbseClass3Subjects, cgbseClass3Chapters } from './cgbseClass3Data';", 
    "import { cgbseClass2Subjects, cgbseClass2Chapters } from './cgbseClass2Data';\nimport { cgbseClass3Subjects, cgbseClass3Chapters } from './cgbseClass3Data';"
  );
}

// 2. Add g2 Subjects Block
const g2SubjectBlock = `
    if (board === 'cgbse' && originalGradeId === 'g2') {
      return resolve(cgbseClass2Subjects);
    }
    if (board === 'cbse' && originalGradeId === 'g2') {
      return resolve([]); // Empty state for CBSE Class 2
    }
`;
if (!content.includes("originalGradeId === 'g2'")) {
  content = content.replace(
    "if (board === 'cgbse' && originalGradeId === 'g3')", 
    g2SubjectBlock + "    if (board === 'cgbse' && originalGradeId === 'g3')"
  );
}

// 3. Add g2 Chapters Block
const g2ChapterBlock = `
    if (board === 'cgbse' && cgbseClass2Chapters[subjectId]) {
      const chapterNames = cgbseClass2Chapters[subjectId];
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
if (!content.includes("cgbseClass2Chapters[subjectId]")) {
  content = content.replace(
    "if (board === 'cgbse' && cgbseClass3Chapters[subjectId])", 
    g2ChapterBlock + "    if (board === 'cgbse' && cgbseClass3Chapters[subjectId])"
  );
}

fs.writeFileSync('src/data/mockAcademicData.ts', content, 'utf8');
