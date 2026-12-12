const fs = require('fs');
let content = fs.readFileSync('src/data/mockAcademicData.ts', 'utf8');

// 1. Add Import
if (!content.includes('cgbseClass1Subjects')) {
  content = content.replace(
    "import { cgbseClass2Subjects, cgbseClass2Chapters } from './cgbseClass2Data';", 
    "import { cgbseClass1Subjects, cgbseClass1Chapters } from './cgbseClass1Data';\nimport { cgbseClass2Subjects, cgbseClass2Chapters } from './cgbseClass2Data';"
  );
}

// 2. Add g1 Subjects Block
const g1SubjectBlock = `
    if (board === 'cgbse' && originalGradeId === 'g1') {
      return resolve(cgbseClass1Subjects);
    }
    if (board === 'cbse' && originalGradeId === 'g1') {
      return resolve([]); // Empty state for CBSE Class 1
    }
`;
if (!content.includes("originalGradeId === 'g1'")) {
  content = content.replace(
    "if (board === 'cgbse' && originalGradeId === 'g2')", 
    g1SubjectBlock + "    if (board === 'cgbse' && originalGradeId === 'g2')"
  );
}

// 3. Add g1 Chapters Block
const g1ChapterBlock = `
    if (board === 'cgbse' && cgbseClass1Chapters[subjectId]) {
      const chapterNames = cgbseClass1Chapters[subjectId];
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
if (!content.includes("cgbseClass1Chapters[subjectId]")) {
  content = content.replace(
    "if (board === 'cgbse' && cgbseClass2Chapters[subjectId])", 
    g1ChapterBlock + "    if (board === 'cgbse' && cgbseClass2Chapters[subjectId])"
  );
}

fs.writeFileSync('src/data/mockAcademicData.ts', content, 'utf8');
