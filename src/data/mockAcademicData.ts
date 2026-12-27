import { Grade, Subject, Chapter, Topic, Lesson, Stream } from '../types/academic';
import { BoardType } from '../context/UserPreferencesContext';
import { buildStableChapterId } from '../utils/academicValidation';
import { cgbseClass10Subjects, cgbseClass10Chapters } from './cgbseClass10Data';
import { cgbseClass1Subjects, cgbseClass1Chapters } from './cgbseClass1Data';
import { cgbseClass2Subjects, cgbseClass2Chapters } from './cgbseClass2Data';
import { cgbseClass3Subjects, cgbseClass3Chapters } from './cgbseClass3Data';
import { cgbseClass4Subjects, cgbseClass4Chapters } from './cgbseClass4Data';
import { cgbseClass5Subjects, cgbseClass5Chapters } from './cgbseClass5Data';
import { cgbseClass6Subjects, cgbseClass6Chapters } from './cgbseClass6Data';
import { cgbseClass7Subjects, cgbseClass7Chapters } from './cgbseClass7Data';
import { cgbseClass8Subjects, cgbseClass8Chapters } from './cgbseClass8Data';
import { cgbseClass9Subjects, cgbseClass9Chapters } from './cgbseClass9Data';
import { cgbseClass11ScienceSubjects, cgbseClass11Chapters } from './cgbseClass11Data';
import { cgbseClass12ScienceSubjects, cgbseClass12Chapters } from './cgbseClass12Data';

export const mockGrades: Grade[] = [
  // Primary
  { id: 'g1', name: 'Class 1', description: 'Foundational learning and basic skills', level: 1, group: 'primary' },
  { id: 'g2', name: 'Class 2', description: 'Early childhood education', level: 2, group: 'primary' },
  { id: 'g3', name: 'Class 3', description: 'Primary cognitive development', level: 3, group: 'primary' },
  { id: 'g4', name: 'Class 4', description: 'Basic sciences and arithmetic', level: 4, group: 'primary' },
  { id: 'g5', name: 'Class 5', description: 'Transition to middle school concepts', level: 5, group: 'primary' },
  // Middle
  { id: 'g6', name: 'Class 6', description: 'Introduction to distinct sciences', level: 6, group: 'middle' },
  { id: 'g7', name: 'Class 7', description: 'Intermediate middle school', level: 7, group: 'middle' },
  { id: 'g8', name: 'Class 8', description: 'Pre-secondary foundational concepts', level: 8, group: 'middle' },
  // Secondary
  { id: 'g9', name: 'Class 9', description: 'Secondary foundation', level: 9, group: 'secondary' },
  { id: 'g10', name: 'Class 10', description: 'Secondary board examination year', level: 10, group: 'secondary' },
  // Higher Secondary
  { id: 'g11', name: 'Class 11', description: 'Higher secondary stream selection', level: 11, group: 'higher-secondary' },
  { id: 'g12', name: 'Class 12', description: 'Higher secondary board examination year', level: 12, group: 'higher-secondary' },
];

const CGBSE_SUBJECTS_BY_GRADE: Record<string, Subject[]> = {
  g1: cgbseClass1Subjects,
  g2: cgbseClass2Subjects,
  g3: cgbseClass3Subjects,
  g4: cgbseClass4Subjects,
  g5: cgbseClass5Subjects,
  g6: cgbseClass6Subjects,
  g7: cgbseClass7Subjects,
  g8: cgbseClass8Subjects,
  g9: cgbseClass9Subjects,
  g10: cgbseClass10Subjects,
};

const CGBSE_CHAPTERS_BY_SUBJECT: Record<string, string[]> = {
  ...cgbseClass1Chapters,
  ...cgbseClass2Chapters,
  ...cgbseClass3Chapters,
  ...cgbseClass4Chapters,
  ...cgbseClass5Chapters,
  ...cgbseClass6Chapters,
  ...cgbseClass7Chapters,
  ...cgbseClass8Chapters,
  ...cgbseClass9Chapters,
  ...cgbseClass10Chapters,
  ...cgbseClass11Chapters,
  ...cgbseClass12Chapters,
};

const CGBSE_TOPICS_BY_CHAPTER: Record<string, Topic[]> = {
  'cgbse-g10-hin-c1': [
    {
      id: 'cgbse-g10-hin-c1-t1',
      chapterId: 'cgbse-g10-hin-c1',
      name: 'अभ्यास के प्रश्न — पाठ से',
      description: 'पाठ्यपुस्तक अभ्यास के प्रश्न एवं उत्तर संरचना',
      order: 1,
      durationMinutes: 20,
      type: 'reading',
    },
    {
      id: 'cgbse-g10-hin-c1-t2',
      chapterId: 'cgbse-g10-hin-c1',
      name: 'पाठ से आगे',
      description: 'चिंतन एवं पाठ से आगे के प्रश्न एवं उत्तर संरचना',
      order: 2,
      durationMinutes: 15,
      type: 'reading',
    },
    {
      id: 'cgbse-g10-hin-c1-t3',
      chapterId: 'cgbse-g10-hin-c1',
      name: 'भाषा के बारे में',
      description: 'व्याकरण एवं भाषा-बोध के प्रश्न एवं उत्तर संरचना',
      order: 3,
      durationMinutes: 15,
      type: 'reading',
    },
    {
      id: 'cgbse-g10-hin-c1-t4',
      chapterId: 'cgbse-g10-hin-c1',
      name: 'परियोजना कार्य',
      description: 'परियोजना एवं गतिविधि संबंधी कार्य संरचना',
      order: 4,
      durationMinutes: 10,
      type: 'interactive',
    },
  ],
  'cgbse-g10-math-c1': [
    {
      id: 'cgbse-g10-math-c1-ex1',
      chapterId: 'cgbse-g10-math-c1',
      name: 'Exercise 1',
      description: 'Practice problems, definitions, and questions for Exercise 1.',
      order: 1,
      durationMinutes: 40,
      type: 'interactive',
    },
    {
      id: 'cgbse-g10-math-c1-ex2',
      chapterId: 'cgbse-g10-math-c1',
      name: 'Exercise 2',
      description: 'Practice problems, algebraic operations, and questions for Exercise 2.',
      order: 2,
      durationMinutes: 40,
      type: 'interactive',
    },
    {
      id: 'cgbse-g10-math-c1-ex3',
      chapterId: 'cgbse-g10-math-c1',
      name: 'Exercise 3',
      description: 'Practice problems, factor theorem, and questions for Exercise 3.',
      order: 3,
      durationMinutes: 40,
      type: 'interactive',
    },
    {
      id: 'cgbse-g10-math-c1-ex4',
      chapterId: 'cgbse-g10-math-c1',
      name: 'Exercise 4',
      description: 'Practice problems, remainder theorem, and questions for Exercise 4.',
      order: 4,
      durationMinutes: 40,
      type: 'interactive',
    },
  ],
  'cgbse-g10-math-c2': [
    {
      id: 'cgbse-g10-math-c2-ex1',
      chapterId: 'cgbse-g10-math-c2',
      name: 'Exercise 1',
      description: 'Forming pairs of linear equations and solving graphically.',
      order: 1,
      durationMinutes: 40,
      type: 'interactive',
    },
    {
      id: 'cgbse-g10-math-c2-ex2',
      chapterId: 'cgbse-g10-math-c2',
      name: 'Exercise 2',
      description: 'Algebraic methods of solving linear equations and word problems.',
      order: 2,
      durationMinutes: 40,
      type: 'interactive',
    },
    {
      id: 'cgbse-g10-math-c2-ex3',
      chapterId: 'cgbse-g10-math-c2',
      name: 'Exercise 3',
      description: 'Conditions for solvability: unique, infinite, and no solution.',
      order: 3,
      durationMinutes: 40,
      type: 'interactive',
    },
  ],
  'cgbse-g10-math-c3': [
    {
      id: 'cgbse-g10-math-c3-ex1',
      chapterId: 'cgbse-g10-math-c3',
      name: 'Exercise 1: Identifying Quadratic Equations',
      description: 'Check whether given algebraic equations are quadratic equations in one variable.',
      order: 1,
      durationMinutes: 25,
      type: 'interactive',
    },
    {
      id: 'cgbse-g10-math-c3-ex2',
      chapterId: 'cgbse-g10-math-c3',
      name: 'Exercise 2: Roots & Factorisation',
      description: 'Verifying roots and solving quadratic equations by factorisation.',
      order: 2,
      durationMinutes: 40,
      type: 'interactive',
    },
    {
      id: 'cgbse-g10-math-c3-ex3',
      chapterId: 'cgbse-g10-math-c3',
      name: 'Exercise 3: Completing the Square & Word Problems',
      description: 'Solving quadratic equations by completing the square and related word problems.',
      order: 3,
      durationMinutes: 45,
      type: 'interactive',
    },
    {
      id: 'cgbse-g10-math-c3-ex4',
      chapterId: 'cgbse-g10-math-c3',
      name: 'Exercise 4: Discriminant & Quadratic Formula',
      description: 'Finding nature of roots using the discriminant and applying the quadratic formula.',
      order: 4,
      durationMinutes: 40,
      type: 'interactive',
    },
    {
      id: 'cgbse-g10-math-c3-ex5',
      chapterId: 'cgbse-g10-math-c3',
      name: 'Exercise 5: Sum, Product & Forming Equations',
      description: 'Sum and product of roots and forming quadratic equations from given roots.',
      order: 5,
      durationMinutes: 35,
      type: 'interactive',
    },
  ],
  'cgbse-g10-math-c4': [
    {
      id: 'cgbse-g10-math-c4-ex1',
      chapterId: 'cgbse-g10-math-c4',
      name: 'Exercise 1: AP Basics & nth Term',
      description:
        'Identifying arithmetic progressions, first term, common difference, nth term, proofs, and word problems.',
      order: 1,
      durationMinutes: 45,
      type: 'interactive',
    },
    {
      id: 'cgbse-g10-math-c4-ex2',
      chapterId: 'cgbse-g10-math-c4',
      name: 'Exercise 2: Arithmetic Mean',
      description: 'Arithmetic mean, inserting multiple means, and related proofs and ratio problems.',
      order: 2,
      durationMinutes: 30,
      type: 'interactive',
    },
    {
      id: 'cgbse-g10-math-c4-ex3',
      chapterId: 'cgbse-g10-math-c4',
      name: 'Exercise 3: Sum of n Terms & Word Problems',
      description: 'Finding the sum of the first n terms of an AP and related word problems.',
      order: 3,
      durationMinutes: 45,
      type: 'interactive',
    },
  ],
  'cgbse-g10-math-c5': [
    {
      id: 'cgbse-g10-math-c5-ex1',
      chapterId: 'cgbse-g10-math-c5',
      name: 'Exercise 1: Ratios, Rates & Work Efficiency',
      description:
        'Comparing scoring rates, race speeds, fresh-to-salt water ratios, and work efficiency problems.',
      order: 1,
      durationMinutes: 30,
      type: 'interactive',
    },
    {
      id: 'cgbse-g10-math-c5-ex2',
      chapterId: 'cgbse-g10-math-c5',
      name: 'Exercise 2: Ratios, Shares & Mixtures',
      description:
        'Dividing quantities in continued/compound ratios, coin denominations, and mixture problems.',
      order: 2,
      durationMinutes: 30,
      type: 'interactive',
    },
    {
      id: 'cgbse-g10-math-c5-ex3',
      chapterId: 'cgbse-g10-math-c5',
      name: 'Exercise 3: Proportion, Direct & Inverse Variation',
      description:
        'Fourth, third, and mean proportionals, continued proportion proofs, and direct/inverse variation.',
      order: 3,
      durationMinutes: 45,
      type: 'interactive',
    },
  ],
  'cgbse-g10-math-c6': [
    {
      id: 'cgbse-g10-math-c6-ex1',
      chapterId: 'cgbse-g10-math-c6',
      name: 'Exercise 1: Cartesian Plane, Quadrants & Coordinates',
      description:
        'Identifying quadrants, axes, origin properties, and comparing coordinates of plotted points.',
      order: 1,
      durationMinutes: 30,
      type: 'interactive',
    },
    {
      id: 'cgbse-g10-math-c6-ex2',
      chapterId: 'cgbse-g10-math-c6',
      name: 'Exercise 2: Distance Formula & Equidistant Points',
      description:
        'Finding distances between points, distance from the origin, and equidistant point conditions.',
      order: 2,
      durationMinutes: 30,
      type: 'interactive',
    },
    {
      id: 'cgbse-g10-math-c6-ex3',
      chapterId: 'cgbse-g10-math-c6',
      name: 'Exercise 3: Slope & Equation of a Straight Line',
      description:
        'Finding slope of segments and lines, slope-intercept form, and equations of straight lines.',
      order: 3,
      durationMinutes: 40,
      type: 'interactive',
    },
  ],
  'cgbse-g10-math-c7': [
    {
      id: 'cgbse-g10-math-c7-ex1',
      chapterId: 'cgbse-g10-math-c7',
      name: 'Exercise 1: Linear & Non-Linear Graphs',
      description:
        'Comparing linear and non-linear graphs, plotting tables of values, slope, parabolas, and reading real-life graphs.',
      order: 1,
      durationMinutes: 35,
      type: 'interactive',
    },
  ],
  'cgbse-g10-math-c8': [
    {
      id: 'cgbse-g10-math-c8-ex1',
      chapterId: 'cgbse-g10-math-c8',
      name: 'Exercise 1: Recurring & Fixed Deposits',
      description:
        'Calculating interest, rate, and maturity amount for recurring deposits and compounded fixed deposits.',
      order: 1,
      durationMinutes: 40,
      type: 'interactive',
    },
    {
      id: 'cgbse-g10-math-c8-ex2',
      chapterId: 'cgbse-g10-math-c8',
      name: 'Exercise 2: Income Tax & Rebates',
      description:
        'Computing taxable income, savings and donation exemptions, tax slabs, education cess, and final-month tax.',
      order: 2,
      durationMinutes: 40,
      type: 'interactive',
    },
  ],
  'cgbse-g10-math-c9': [
    {
      id: 'cgbse-g10-math-c9-ex1',
      chapterId: 'cgbse-g10-math-c9',
      name: 'Exercise 1: Trigonometric Identities',
      description:
        'Proving fundamental trigonometric identities using reciprocal, quotient, and Pythagorean relations.',
      order: 1,
      durationMinutes: 40,
      type: 'interactive',
    },
    {
      id: 'cgbse-g10-math-c9-ex2',
      chapterId: 'cgbse-g10-math-c9',
      name: 'Exercise 2: Trigonometric Equations',
      description:
        'Solving trigonometric equations for acute and boundary angles in 0° ≤ θ ≤ 90°.',
      order: 2,
      durationMinutes: 30,
      type: 'interactive',
    },
    {
      id: 'cgbse-g10-math-c9-ex3',
      chapterId: 'cgbse-g10-math-c9',
      name: 'Exercise 3: Complementary Angles',
      description:
        'Evaluating ratios, proving identities, and solving equations using (90° − θ) complementary relations.',
      order: 3,
      durationMinutes: 45,
      type: 'interactive',
    },
  ],
  'cgbse-g10-math-c10': [
    {
      id: 'cgbse-g10-math-c10-ex1',
      chapterId: 'cgbse-g10-math-c10',
      name: 'Exercise 1: Angles of Elevation & Depression',
      description:
        'Solving height and distance problems using angles of elevation, angles of depression, and trigonometric ratios.',
      order: 1,
      durationMinutes: 40,
      type: 'interactive',
    },
  ],
  'cgbse-g10-math-c11': [
    {
      id: 'cgbse-g10-math-c11-ex1',
      chapterId: 'cgbse-g10-math-c11',
      name: 'Exercise 1: Scale Factor & Map Scaling',
      description:
        'Calculating actual distances, areas, and scaled lengths using map scales and scale factors.',
      order: 1,
      durationMinutes: 20,
      type: 'interactive',
    },
    {
      id: 'cgbse-g10-math-c11-ex2',
      chapterId: 'cgbse-g10-math-c11',
      name: 'Exercise 2: Basic Proportionality Theorem (BPT)',
      description:
        'Applying BPT (Thales’ theorem) and its converse to parallel segments, ratios, and proofs.',
      order: 2,
      durationMinutes: 40,
      type: 'interactive',
    },
    {
      id: 'cgbse-g10-math-c11-ex3',
      chapterId: 'cgbse-g10-math-c11',
      name: 'Exercise 3: Similar Polygons & Corresponding Parts',
      description:
        'Finding unknown sides, angles, perimeters, and valid similarity correspondences in polygons.',
      order: 3,
      durationMinutes: 40,
      type: 'interactive',
    },
    {
      id: 'cgbse-g10-math-c11-ex4',
      chapterId: 'cgbse-g10-math-c11',
      name: 'Exercise 4: Similarity of Triangles & Areas',
      description:
        'Applying triangle similarity, shadow/river models, altitude relations, and area-ratio theorems.',
      order: 4,
      durationMinutes: 40,
      type: 'interactive',
    },
    {
      id: 'cgbse-g10-math-c11-ex5',
      chapterId: 'cgbse-g10-math-c11',
      name: 'Exercise 5: Criteria, Pythagoras & Applications',
      description:
        'Similarity criteria (AA, SAS, SSS), Pythagoras theorem proofs, and scale-model applications.',
      order: 5,
      durationMinutes: 45,
      type: 'interactive',
    },
  ],
  'cgbse-g10-math-c12': [
    {
      id: 'cgbse-g10-math-c12-ex1',
      chapterId: 'cgbse-g10-math-c12',
      name: 'Exercise 1: Chords & Perpendicular from Centre',
      description:
        'Using the perpendicular from the centre to a chord to calculate chord lengths, radii, and congruence proofs.',
      order: 1,
      durationMinutes: 35,
      type: 'interactive',
    },
    {
      id: 'cgbse-g10-math-c12-ex2',
      chapterId: 'cgbse-g10-math-c12',
      name: 'Exercise 2: Equal Chords & Distance from Centre',
      description:
        'Applying equidistance of equal chords from the centre to parallel chords, internally touching circles, and proofs.',
      order: 2,
      durationMinutes: 30,
      type: 'interactive',
    },
    {
      id: 'cgbse-g10-math-c12-ex3',
      chapterId: 'cgbse-g10-math-c12',
      name: 'Exercise 3: Angles Subtended by Arcs & Chords',
      description:
        'Using central-angle and inscribed-angle theorems, angles in a semicircle, and same-segment relations.',
      order: 3,
      durationMinutes: 35,
      type: 'interactive',
    },
    {
      id: 'cgbse-g10-math-c12-ex4',
      chapterId: 'cgbse-g10-math-c12',
      name: 'Exercise 4: Cyclic Quadrilaterals',
      description:
        'Solving interior/exterior angle problems and proving cyclic properties using supplementary opposite angles.',
      order: 4,
      durationMinutes: 40,
      type: 'interactive',
    },
    {
      id: 'cgbse-g10-math-c12-ex5',
      chapterId: 'cgbse-g10-math-c12',
      name: 'Exercise 5: Tangents to a Circle',
      description:
        'Applying tangent-radius perpendicularity, equal external tangents, and classic tangent geometry proofs.',
      order: 5,
      durationMinutes: 35,
      type: 'interactive',
    },
  ],
  'cgbse-g10-math-c13': [
    {
      id: 'cgbse-g10-math-c13-ex1',
      chapterId: 'cgbse-g10-math-c13',
      name: 'Exercise 1: Segments, Angles & Triangles',
      description:
        'Compass transfer of line segments, angle bisection strategies, triangle inequality checks, and angle-sum verification.',
      order: 1,
      durationMinutes: 30,
      type: 'interactive',
    },
    {
      id: 'cgbse-g10-math-c13-ex2',
      chapterId: 'cgbse-g10-math-c13',
      name: 'Exercise 2: Similar Triangles (Scale Factor)',
      description:
        'Constructing similar triangles using ray division and parallel lines for both proper and improper scale factors.',
      order: 2,
      durationMinutes: 25,
      type: 'interactive',
    },
    {
      id: 'cgbse-g10-math-c13-ex3',
      chapterId: 'cgbse-g10-math-c13',
      name: 'Exercise 3: Perpendiculars, Quadrilaterals, Incircle & Circumcircle',
      description:
        'Perpendicular bisectors, parallel lines, quadrilaterals, circumcircle, incircle, and finding the centre of a circle.',
      order: 3,
      durationMinutes: 45,
      type: 'interactive',
    },
  ],
  'cgbse-g10-math-c14': [
    {
      id: 'cgbse-g10-math-c14-ex1',
      chapterId: 'cgbse-g10-math-c14',
      name: 'Exercise 1: Mathematical Statements, Axioms & Definitions',
      description:
        'Evaluating truth values of mathematical statements, applying axioms and definitions, and identifying permissible rational values.',
      order: 1,
      durationMinutes: 35,
      type: 'interactive',
    },
    {
      id: 'cgbse-g10-math-c14-ex2',
      chapterId: 'cgbse-g10-math-c14',
      name: 'Exercise 2: Logical Implications, Counterexamples & Negations',
      description:
        'Symbolic form, counterexamples, quantifiers, negations, and one-way vs. two-way implications.',
      order: 2,
      durationMinutes: 35,
      type: 'interactive',
    },
    {
      id: 'cgbse-g10-math-c14-ex3',
      chapterId: 'cgbse-g10-math-c14',
      name: 'Exercise 3: Deductive Proofs & Algebraic Identities',
      description:
        'Step-by-step deductive proofs for polygon angles, arithmetic progressions, consecutive integers, and divisibility.',
      order: 3,
      durationMinutes: 30,
      type: 'interactive',
    },
  ],
  'cgbse-g10-math-c15': [
    {
      id: 'cgbse-g10-math-c15-ex1',
      chapterId: 'cgbse-g10-math-c15',
      name: 'Exercise 1: Diagonals of Cube & Cuboid',
      description:
        'Calculating face diagonals and space diagonals of cubes and cuboids using Pythagoras theorem.',
      order: 1,
      durationMinutes: 15,
      type: 'interactive',
    },
    {
      id: 'cgbse-g10-math-c15-ex2',
      chapterId: 'cgbse-g10-math-c15',
      name: 'Exercise 2: Surface Area & Volume of Cylinders',
      description:
        'Curved and total surface area, painting and roller applications, capacity, melting, and recasting cylinders.',
      order: 2,
      durationMinutes: 45,
      type: 'interactive',
    },
    {
      id: 'cgbse-g10-math-c15-ex3',
      chapterId: 'cgbse-g10-math-c15',
      name: 'Exercise 3: Surface Area & Volume of Cones',
      description:
        'Slant height, curved and total surface area, tents, conical vessels, revolutions, and cylinder-cone ratios.',
      order: 3,
      durationMinutes: 35,
      type: 'interactive',
    },
    {
      id: 'cgbse-g10-math-c15-ex4',
      chapterId: 'cgbse-g10-math-c15',
      name: 'Exercise 4: Surface Area & Volume of Spheres',
      description:
        'Surface area, volume, melting and recasting spheres, balloons, and area-volume scaling ratios.',
      order: 4,
      durationMinutes: 40,
      type: 'interactive',
    },
    {
      id: 'cgbse-g10-math-c15-ex5',
      chapterId: 'cgbse-g10-math-c15',
      name: 'Exercise 5: Combination of Solids',
      description:
        'Composite surface area and volume problems combining cubes, cuboids, cylinders, cones, spheres, and hemispheres.',
      order: 5,
      durationMinutes: 30,
      type: 'interactive',
    },
  ],
  'cgbse-g10-math-c16': [
    {
      id: 'cgbse-g10-math-c16-ex1',
      chapterId: 'cgbse-g10-math-c16',
      name: 'Exercise 1: Mean, Median & Mode of Ungrouped Data',
      description:
        'Choosing the right measure of central tendency and calculating mean, median, and mode for ungrouped data.',
      order: 1,
      durationMinutes: 30,
      type: 'interactive',
    },
    {
      id: 'cgbse-g10-math-c16-ex2',
      chapterId: 'cgbse-g10-math-c16',
      name: 'Exercise 2: Mean, Median & Mode of Grouped Data',
      description:
        'Frequency distribution tables, computing mean, mode, and median for grouped classes, and drawing data conclusions.',
      order: 2,
      durationMinutes: 35,
      type: 'interactive',
    },
  ],
};

// Strictly isolated CBSE registries (populated only with verified CBSE curriculum)
const CBSE_SUBJECTS_BY_GRADE: Record<string, Subject[]> = {};
const CBSE_CHAPTERS_BY_SUBJECT: Record<string, string[]> = {};
const CBSE_TOPICS_BY_CHAPTER: Record<string, Topic[]> = {};

export const fetchGrades = async (board: BoardType): Promise<Grade[]> => {
  return new Promise((resolve) =>
    setTimeout(() => resolve(mockGrades.map((g) => ({ ...g, id: `${board}-${g.id}` }))), 300)
  );
};

export const fetchSubjectsByGrade = async (
  gradeId: string,
  board: BoardType,
  stream?: Stream
): Promise<Subject[]> => {
  return new Promise((resolve) =>
    setTimeout(() => {
      if (!gradeId.startsWith(`${board}-`)) {
        return resolve([]);
      }

      const originalGradeId = gradeId.replace(/^cgbse-|^cbse-/, '');
      const grade = mockGrades.find((g) => g.id === originalGradeId);
      if (!grade) return resolve([]);

      if (board === 'cbse') {
        const cbseKey = stream ? `${originalGradeId}-${stream}` : originalGradeId;
        return resolve(CBSE_SUBJECTS_BY_GRADE[cbseKey] ?? []);
      }

      if (originalGradeId === 'g11') {
        return resolve(stream === 'science' ? cgbseClass11ScienceSubjects : []);
      }

      if (originalGradeId === 'g12') {
        return resolve(stream === 'science' ? cgbseClass12ScienceSubjects : []);
      }

      return resolve(CGBSE_SUBJECTS_BY_GRADE[originalGradeId] ?? []);
    }, 300)
  );
};

export const fetchChaptersBySubject = async (
  subjectId: string,
  _subjectName: string,
  board: BoardType,
  _totalChapters: number = 0
): Promise<Chapter[]> => {
  return new Promise((resolve) =>
    setTimeout(() => {
      if (!subjectId.startsWith(`${board}-`)) {
        return resolve([]);
      }

      const chapterRegistry =
        board === 'cgbse' ? CGBSE_CHAPTERS_BY_SUBJECT : CBSE_CHAPTERS_BY_SUBJECT;
      const topicRegistry =
        board === 'cgbse' ? CGBSE_TOPICS_BY_CHAPTER : CBSE_TOPICS_BY_CHAPTER;

      const chapterNames = chapterRegistry[subjectId];
      if (!chapterNames || chapterNames.length === 0) {
        return resolve([]);
      }

      const chapters: Chapter[] = chapterNames.map((name, i) => {
        const id = buildStableChapterId(subjectId, name);
        const isHinCh1 = id === 'cgbse-g10-hin-c1';
        const isMathCh1 = id === 'cgbse-g10-math-c1';
        const isMathCh2 = id === 'cgbse-g10-math-c2';
        const isMathCh3 = id === 'cgbse-g10-math-c3';
        const isMathCh4 = id === 'cgbse-g10-math-c4';
        const isMathCh5 = id === 'cgbse-g10-math-c5';
        const isMathCh6 = id === 'cgbse-g10-math-c6';
        const isMathCh7 = id === 'cgbse-g10-math-c7';
        const isMathCh8 = id === 'cgbse-g10-math-c8';
        const isMathCh9 = id === 'cgbse-g10-math-c9';
        const isMathCh10 = id === 'cgbse-g10-math-c10';
        const isMathCh11 = id === 'cgbse-g10-math-c11';
        const isMathCh12 = id === 'cgbse-g10-math-c12';
        const isMathCh13 = id === 'cgbse-g10-math-c13';
        const isMathCh14 = id === 'cgbse-g10-math-c14';
        const isMathCh15 = id === 'cgbse-g10-math-c15';
        const isMathCh16 = id === 'cgbse-g10-math-c16';
        const authoredTopicsCount = topicRegistry[id]?.length ?? 0;

        return {
          id,
          subjectId,
          name,
          description: isHinCh1
            ? 'कवि: केदारनाथ अग्रवाल'
            : isMathCh1
            ? 'Polynomials concept modules and 4 chapter exercises.'
            : isMathCh2
            ? 'Forming linear equations, graphical solutions, and algebraic methods.'
            : isMathCh3
            ? 'Identifying quadratic equations, roots, factorisation, and the quadratic formula.'
            : isMathCh4
            ? 'Identifying APs, common difference, nth term, and sum of n terms.'
            : isMathCh5
            ? 'Ratios, work efficiency, shares, mixtures, proportion, and direct/inverse variation.'
            : isMathCh6
            ? 'Cartesian plane, distance formula, equidistant points, slope, and line equations.'
            : isMathCh7
            ? 'Linear and non-linear graphs, constant slope, parabolas, and reading real-life graphs.'
            : isMathCh8
            ? 'Recurring deposits, compounded fixed deposits, income tax slabs, exemptions, and cess.'
            : isMathCh9
            ? 'Proving identities, solving trigonometric equations, and applying complementary angle relations.'
            : isMathCh10
            ? 'Angles of elevation and depression, two-triangle setups, and trigonometric applications.'
            : isMathCh11
            ? 'Scale factors, Basic Proportionality Theorem, similar polygons, triangle areas, and Pythagoras theorem.'
            : isMathCh12
            ? 'Chords, equidistance from the centre, arc/inscribed angles, cyclic quadrilaterals, and tangents.'
            : isMathCh13
            ? 'Compass transfer, angle bisection, similar triangles, perpendiculars, quadrilaterals, incircle, and circumcircle.'
            : isMathCh14
            ? 'Mathematical statements, axioms, counterexamples, logical implications, negations, and deductive proofs.'
            : isMathCh15
            ? 'Diagonals of cubes and cuboids, cylinders, cones, spheres, hemispheres, and combinations of solids.'
            : isMathCh16
            ? 'Mean, median, and mode for ungrouped and grouped data, frequency tables, and interpreting conclusions.'
            : `Learn about ${name}.`,
          order: i + 1,
          totalTopics: authoredTopicsCount,
        };
      });

      return resolve(chapters);
    }, 300)
  );
};

export const fetchTopicsByChapter = async (
  chapterId: string,
  _chapterName: string,
  board: BoardType,
  _totalTopics: number = 0
): Promise<Topic[]> => {
  return new Promise((resolve) =>
    setTimeout(() => {
      if (!chapterId.startsWith(`${board}-`)) {
        return resolve([]);
      }

      const topicRegistry =
        board === 'cgbse' ? CGBSE_TOPICS_BY_CHAPTER : CBSE_TOPICS_BY_CHAPTER;

      return resolve(topicRegistry[chapterId] ?? []);
    }, 300)
  );
};

export const fetchLessonByTopic = async (
  topicId: string,
  _topicName: string,
  board: BoardType
): Promise<Lesson | null> => {
  return new Promise((resolve) =>
    setTimeout(() => {
      if (!topicId.startsWith(`${board}-`)) {
        return resolve(null);
      }

      // No generic cross-board placeholder lessons; return null until authored lesson exists
      return resolve(null);
    }, 300)
  );
};

