const fs = require('fs');

let content = fs.readFileSync('src/data/mockAcademicData.ts', 'utf8');

// Ensure we import the new class 11 and 12 data
if (!content.includes('cgbseClass11ScienceSubjects')) {
  content = content.replace("import { cgbseClass9Subjects, cgbseClass9Chapters } from './cgbseClass9Data';", 
  "import { cgbseClass9Subjects, cgbseClass9Chapters } from './cgbseClass9Data';\nimport { cgbseClass11ScienceSubjects, cgbseClass11Chapters } from './cgbseClass11Data';\nimport { cgbseClass12ScienceSubjects, cgbseClass12Chapters } from './cgbseClass12Data';");
}

// Intercept g11/g12 subjects in fetchSubjectsByGrade
const g11g12SubjectBlock = `
    if (board === 'cgbse' && originalGradeId === 'g11' && stream === 'science') {
      return resolve(cgbseClass11ScienceSubjects);
    }
    if (board === 'cbse' && originalGradeId === 'g11') {
      return resolve([]);
    }
    if (board === 'cgbse' && originalGradeId === 'g11') {
       return resolve([]);
    }
    if (board === 'cgbse' && originalGradeId === 'g12' && stream === 'science') {
      return resolve(cgbseClass12ScienceSubjects);
    }
    if (board === 'cbse' && originalGradeId === 'g12') {
      return resolve([]);
    }
    if (board === 'cgbse' && originalGradeId === 'g12') {
       return resolve([]);
    }
`;

if (!content.includes("originalGradeId === 'g11' && stream === 'science'")) {
  content = content.replace("if (board === 'cgbse' && originalGradeId === 'g9')", g11g12SubjectBlock + "    if (board === 'cgbse' && originalGradeId === 'g9')");
}

// Intercept g11/g12 chapters in fetchChaptersBySubject
const g11g12ChapterBlock = `
    if (board === 'cgbse' && cgbseClass11Chapters[subjectId]) {
      const chapterNames = cgbseClass11Chapters[subjectId];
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
    if (board === 'cgbse' && cgbseClass12Chapters[subjectId]) {
      const chapterNames = cgbseClass12Chapters[subjectId];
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

if (!content.includes("cgbseClass11Chapters[subjectId]")) {
  content = content.replace("if (board === 'cgbse' && cgbseClass9Chapters[subjectId])", g11g12ChapterBlock + "    if (board === 'cgbse' && cgbseClass9Chapters[subjectId])");
}

fs.writeFileSync('src/data/mockAcademicData.ts', content, 'utf8');
