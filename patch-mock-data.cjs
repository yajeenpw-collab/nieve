const fs = require('fs');

let content = fs.readFileSync('src/data/mockAcademicData.ts', 'utf8');

if (!content.includes('import { cgbseClass10Subjects, cgbseClass10Chapters }')) {
  content = content.replace("import { BoardType } from '../context/UserPreferencesContext';", "import { BoardType } from '../context/UserPreferencesContext';\nimport { cgbseClass10Subjects, cgbseClass10Chapters } from './cgbseClass10Data';");
}

const blockToInsert = `
    if (board === 'cgbse' && originalGradeId === 'g10') {
      return resolve(cgbseClass10Subjects);
    }
    if (board === 'cbse' && originalGradeId === 'g10') {
      return resolve([]); // Empty state for CBSE Class 10
    }
`;

content = content.replace("if (grade.group === 'primary') {", blockToInsert + "    if (grade.group === 'primary') {");

const chapterBlockToInsert = `
    if (board === 'cgbse' && cgbseClass10Chapters[subjectId]) {
      const chapterNames = cgbseClass10Chapters[subjectId];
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

content = content.replace('// Dynamically generate chapters based on requested total', chapterBlockToInsert + '    // Dynamically generate chapters based on requested total');

fs.writeFileSync('src/data/mockAcademicData.ts', content, 'utf8');
