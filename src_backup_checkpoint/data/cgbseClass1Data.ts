import { Subject } from '../types/academic';

export const cgbseClass1Subjects: Subject[] = [
  { id: 'cgbse-g1-eng', gradeId: 'cgbse-g1', name: 'English', description: 'Literature and grammar.', iconName: 'BookText', colorTheme: 'indigo' as any, totalChapters: 19 },
  { id: 'cgbse-g1-hin', gradeId: 'cgbse-g1', name: 'Hindi', description: 'Varnamala, matras, and simple stories.', iconName: 'Languages', colorTheme: 'rose' as any, totalChapters: 20 },
  { id: 'cgbse-g1-math', gradeId: 'cgbse-g1', name: 'Mathematics', description: 'Numbers, basic operations, and geometry.', iconName: 'Calculator', colorTheme: 'blue' as any, totalChapters: 14 }
];

export const cgbseClass1Chapters: Record<string, string[]> = {
  'cgbse-g1-eng': [
    "Here I am...",
    "My name is...",
    "Help me God",
    "Hello! Hello!",
    "Playthings around us",
    "Tools around us",
    "Birds around us",
    "Creatures around us",
    "Shapes around us",
    "Vegetables around us",
    "Colours around us",
    "Fruits around us",
    "Animals around us",
    "Symbols around us",
    "Things around us - 1",
    "Things around us - 2",
    "Clothes around us",
    "Flowers around us",
    "Things around us - 3 (In kitchen)"
  ],
  'cgbse-g1-hin': [
    "आमाँ के टोकरी",
    "चार चना",
    "मुसवा हो! माँउ सोवत है",
    "पगड़ी",
    "गमला",
    "अनार",
    "राजा आ",
    "अमली—कुसियार",
    "तितली",
    "धुधवा आईस",
    "लाल अउ पीलू",
    "बंदरा आईस",
    "मेला",
    "ओढ़नी",
    "खेलोगा वाले",
    "झंडा",
    "बंदरा अउ चिटरा",
    "हतीन चलिस चंदा मा",
    "टुइट",
    "एमन ला चलो जानव"
  ],
  'cgbse-g1-math': [
    "Let's play Maths",
    "Comparison",
    "Numbers from one to nine",
    "Addition",
    "Counting till Twenty",
    "Numbers till Fifty",
    "Subtraction",
    "Numbers till Hundred",
    "Length",
    "Capacity",
    "Money",
    "Time",
    "Shapes",
    "Understanding Data"
  ]
};
