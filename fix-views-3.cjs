const fs = require('fs');
let path = 'src/views/classes/LessonView.tsx';
let content = fs.readFileSync(path, 'utf8');
content = content.replace('Promise.resolve([board])', 'Promise.resolve([])');
content = content.replace('board, board]', 'board]');
fs.writeFileSync(path, content, 'utf8');
