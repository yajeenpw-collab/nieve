import { Subject } from '../types/academic';

export const cgbseClass2Subjects: Subject[] = [
  { id: 'cgbse-g2-eng', gradeId: 'cgbse-g2', name: 'English', description: 'Literature and grammar.', iconName: 'BookText', colorTheme: 'indigo' as any, totalChapters: 30 },
  { id: 'cgbse-g2-hin', gradeId: 'cgbse-g2', name: 'Hindi', description: 'Literature and Vyakaran.', iconName: 'Languages', colorTheme: 'rose' as any, totalChapters: 19 },
  { id: 'cgbse-g2-math', gradeId: 'cgbse-g2', name: 'Mathematics', description: 'Numbers, operations, and geometry.', iconName: 'Calculator', colorTheme: 'blue' as any, totalChapters: 13 }
];

export const cgbseClass2Chapters: Record<string, string[]> = {
  'cgbse-g2-eng': [
    "About Me",
    "Good Morning Song",
    "Search Engine",
    "Prayer Time - God Is Great",
    "Big and Small",
    "What Do You Eat?",
    "ABCD Song",
    "Days of the Week",
    "Numbers",
    "They Help Us",
    "Ramu and the Rat",
    "The Parrot",
    "The Butterfly",
    "I See.....",
    "The Clock",
    "The Crane",
    "Open Them Shut Them",
    "Hands Up",
    "On the Way to School",
    "Bittu Swing on the Trees",
    "The Red Chilly",
    "How We Are!",
    "Before, Between and Behind",
    "The Animal World",
    "The World of Birds",
    "Moni and Her Doll",
    "We Are Friends",
    "Early in the Morning",
    "My Introduction",
    "Can You Do This?"
  ],
  'cgbse-g2-hin': [
    "तितली अउ डुँहरू",
    "पुतरी रानी के बिहाव",
    "कोन बोलिस म्याऊँ ?",
    "भालू हा खेलिस फुटबॉल",
    "चतुरा चीकू",
    "चींटी अउ हाथी",
    "एकता के बल",
    "कोन ?",
    "माटी",
    "गजब होइस",
    "मड़ई-मेला",
    "ऊँट चलय",
    "आईस एकठन खबर",
    "मुसवा ला मिलिस सीस",
    "धाम",
    "नन्हे-नन्हे डग",
    "चित्रकोट जलप्रपात",
    "का हे ओकर नाव ?",
    "साहसी बनव"
  ],
  'cgbse-g2-math': [
    "Revision",
    "Numbers",
    "Addition",
    "Subtraction",
    "Multiplication",
    "Division",
    "Length",
    "Weight",
    "Capacity",
    "Time",
    "Shapes",
    "Money",
    "Understanding Data"
  ]
};
