const fs = require('fs');

let content = fs.readFileSync('src/data/mockAcademicData.ts', 'utf8');

// Ensure we import the new class 9 data
if (!content.includes('cgbseClass9Subjects')) {
  content = content.replace("import { cgbseClass10Subjects, cgbseClass10Chapters } from './cgbseClass10Data';", 
  "import { cgbseClass10Subjects, cgbseClass10Chapters } from './cgbseClass10Data';\nimport { cgbseClass9Subjects, cgbseClass9Chapters } from './cgbseClass9Data';");
}

// Intercept g9 subjects in fetchSubjectsByGrade
const g9SubjectBlock = `
    if (board === 'cgbse' && originalGradeId === 'g9') {
      return resolve(cgbseClass9Subjects);
    }
    if (board === 'cbse' && originalGradeId === 'g9') {
      return resolve([]); // Empty state for CBSE Class 9
    }
`;

if (!content.includes("originalGradeId === 'g9'")) {
  content = content.replace("if (board === 'cgbse' && originalGradeId === 'g10')", g9SubjectBlock + "    if (board === 'cgbse' && originalGradeId === 'g10')");
}

// Intercept g9 chapters in fetchChaptersBySubject
const g9ChapterBlock = `
    if (board === 'cgbse' && cgbseClass9Chapters[subjectId]) {
      const chapterNames = cgbseClass9Chapters[subjectId];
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

if (!content.includes("cgbseClass9Chapters[subjectId]")) {
  content = content.replace("if (board === 'cgbse' && cgbseClass10Chapters[subjectId])", g9ChapterBlock + "    if (board === 'cgbse' && cgbseClass10Chapters[subjectId])");
}

fs.writeFileSync('src/data/mockAcademicData.ts', content, 'utf8');
