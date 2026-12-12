import React from 'react';
import { useClassesState } from './classes/ClassesStateContext';
import { useUserPreferences } from '../context/UserPreferencesContext';
import { ClassesBreadcrumbs } from './classes/ClassesBreadcrumbs';
import { GradesView } from './classes/GradesView';
import { SubjectsView } from './classes/SubjectsView';
import { ChaptersView } from './classes/ChaptersView';
import { TopicsView } from './classes/TopicsView';
import { LessonView } from './classes/LessonView';
import { ChapterContentView } from './classes/ChapterContentView';
import { PolynomialsExerciseView } from './classes/PolynomialsExerciseView';
import { getChapterStudyMode } from '../data/chapters/registry';
import { SectionHeader } from '../components/ui/SectionHeader';

const ClassesContent: React.FC = () => {
  const { board } = useUserPreferences();
  const {
    selectedGrade,
    selectedStream,
    selectedSubject,
    selectedChapter,
    selectedTopic,
  } = useClassesState();

  const isPolynomialsChapter = selectedChapter?.id === 'cgbse-g10-math-c1';
  const chapterStudyMode = selectedChapter
    ? getChapterStudyMode(selectedChapter.id, board)
    : null;

  // Inside active Chapter study views or Exercises, use the compact StudyHeaderStrip
  // instead of the tall outer SectionHeader so Question 1 starts immediately above the fold.
  const isInStudyView = Boolean(selectedChapter || selectedTopic);

  let title = 'Classes & Curriculum';
  let description = 'Select your class to explore subjects, chapters, and lessons.';

  if (selectedSubject) {
    title = selectedSubject.name;
    description = selectedSubject.description;
  } else if (selectedStream && selectedGrade) {
    const streamName = selectedStream.charAt(0).toUpperCase() + selectedStream.slice(1);
    title = `${selectedGrade.name} - ${streamName}`;
    description = `Curriculum for ${selectedGrade.name} ${streamName} stream.`;
  } else if (selectedGrade) {
    title =
      selectedGrade.group === 'higher-secondary'
        ? `${selectedGrade.name} Stream Selection`
        : `${selectedGrade.name} Subjects`;
    description = selectedGrade.description;
  }

  return (
    <div className={isInStudyView ? 'space-y-3.5' : 'space-y-6'}>
      {!isInStudyView && (
        <SectionHeader
          title={title}
          description={description}
          category="Academic Core"
          badge="Curriculum"
          badgeVariant="neutral"
        />
      )}

      <ClassesBreadcrumbs />

      <div className="pb-10">
        {!selectedGrade && <GradesView />}
        {selectedGrade && !selectedSubject && <SubjectsView />}
        {selectedSubject && !selectedChapter && <ChaptersView />}
        {selectedChapter && !selectedTopic && (
          chapterStudyMode === 'textbook-qa' ? (
            <ChapterContentView chapter={selectedChapter} />
          ) : (
            <TopicsView />
          )
        )}
        {selectedTopic && (
          isPolynomialsChapter && selectedChapter ? (
            <PolynomialsExerciseView topic={selectedTopic} chapter={selectedChapter} />
          ) : (
            <LessonView />
          )
        )}
      </div>
    </div>
  );
};

export const ClassesView: React.FC = () => {
  return <ClassesContent />;
};
