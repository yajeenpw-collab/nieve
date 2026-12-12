/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { NavigationProvider, useNavigation } from './context/NavigationContext';
import { UserPreferencesProvider } from './context/UserPreferencesContext';
import { ClassesStateProvider } from './views/classes/ClassesStateContext';
import { AppLayout } from './components/layout/AppLayout';
import { HomeView } from './views/HomeView';
import { StudyView } from './views/StudyView';
import { ClassesView } from './views/ClassesView';
import { MathematicsView } from './views/MathematicsView';
import { TextbookLearningView } from './views/TextbookLearningView';
import { NieveAIView } from './views/NieveAIView';
import { PracticeView } from './views/PracticeView';
import { TestsView } from './views/TestsView';
import { QuestionBankView } from './views/QuestionBankView';
import { ProfileView } from './views/ProfileView';

const SectionRenderer: React.FC = () => {
  const { activeSection } = useNavigation();

  switch (activeSection) {
    case 'home':
      return <HomeView />;
    case 'study':
      return <StudyView />;
    case 'classes':
      return <ClassesView />;
    case 'mathematics':
      return <MathematicsView />;
    case 'textbook-learning':
      return <TextbookLearningView />;
    case 'nieve-ai':
      return <NieveAIView />;
    case 'practice':
      return <PracticeView />;
    case 'tests':
      return <TestsView />;
    case 'question-bank':
      return <QuestionBankView />;
    case 'profile':
      return <ProfileView />;
    default:
      return <HomeView />;
  }
};

export default function App() {
  return (
    <UserPreferencesProvider>
      <NavigationProvider>
        <ClassesStateProvider>
          <AppLayout>
            <SectionRenderer />
          </AppLayout>
        </ClassesStateProvider>
      </NavigationProvider>
    </UserPreferencesProvider>
  );
}
