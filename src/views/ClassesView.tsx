import React from 'react';
import { ClassesStateProvider, useClassesState } from './classes/ClassesStateContext';
import { ClassesBreadcrumbs } from './classes/ClassesBreadcrumbs';
import { GradesView } from './classes/GradesView';
import { SubjectsView } from './classes/SubjectsView';
import { ChaptersView } from './classes/ChaptersView';
import { TopicsView } from './classes/TopicsView';
import { LessonView } from './classes/LessonView';
import { ChapterContentView } from './classes/ChapterContentView';
import { PolynomialsExerciseView } from './classes/PolynomialsExerciseView';
import { hasChapterTextbookContent } from '../data/cgbseClass10HindiCh1Data';
import { SectionHeader } from '../components/ui/SectionHeader';

const ClassesContent: React.FC = () => {
  const {
    selectedGrade,
    selectedStream,
    selectedSubject,
    selectedChapter,
    selectedTopic,
  } = useClassesState();

  const isPolynomialsChapter = selectedChapter?.id === 'cgbse-g10-math-c1';

  // Determine current header title and description based on state
  let title = 'Classes & Curriculum';
  let description = 'Select your class to explore subjects, chapters, and lessons.';
  
  if (selectedTopic) {
    title = selectedTopic.name;
    description = selectedTopic.description;
  } else if (selectedChapter) {
    title = selectedChapter.name;
    description = selectedChapter.description;
  } else if (selectedSubject) {
    title = selectedSubject.name;
    description = selectedSubject.description;
  } else if (selectedStream && selectedGrade) {
    const streamName = selectedStream.charAt(0).toUpperCase() + selectedStream.slice(1);
    title = `${selectedGrade.name} - ${streamName}`;
    description = `Curriculum for ${selectedGrade.name} ${streamName} stream.`;
  } else if (selectedGrade) {
    title = selectedGrade.group === 'higher-secondary' ? `${selectedGrade.name} Stream Selection` : `${selectedGrade.name} Subjects`;
    description = selectedGrade.description;
  }

  return (
    <div className="space-y-6">
      <SectionHeader
        title={title}
        description={description}
        category="Academic Core"
        badge={
          selectedTopic
            ? isPolynomialsChapter
              ? 'Exercise Active'
              : 'Lesson Active'
            : 'Curriculum'
        }
        badgeVariant={selectedTopic ? 'brand' : 'neutral'}
      />

      <ClassesBreadcrumbs />

      <div className="pb-10">
        {!selectedGrade && <GradesView />}
        {selectedGrade && !selectedSubject && <SubjectsView />}
        {selectedSubject && !selectedChapter && <ChaptersView />}
        {selectedChapter && !selectedTopic && (
          hasChapterTextbookContent(selectedChapter.id) ? (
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
