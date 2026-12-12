const fs = require('fs');
let content = fs.readFileSync('src/data/mockAcademicData.ts', 'utf8');

// Remove CBSE interceptions for g11 and g12 to let them fall through to the default mock data
content = content.replace(`    if (board === 'cbse' && originalGradeId === 'g11') {
      return resolve([]);
    }`, '');
content = content.replace(`    if (board === 'cgbse' && originalGradeId === 'g11') {
       return resolve([]);
    }`, '');
content = content.replace(`    if (board === 'cbse' && originalGradeId === 'g12') {
      return resolve([]);
    }`, '');
content = content.replace(`    if (board === 'cgbse' && originalGradeId === 'g12') {
       return resolve([]);
    }`, '');

fs.writeFileSync('src/data/mockAcademicData.ts', content, 'utf8');
