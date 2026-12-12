import React from 'react';
import { SECTION_ARCHITECTURES } from '../config/navigation';
import { SectionFoundationView } from '../components/foundation/SectionFoundationView';

export const TextbookLearningView: React.FC = () => {
  const architecture = SECTION_ARCHITECTURES['textbook-learning'];

  return (
    <SectionFoundationView
      architecture={architecture}
      badge="Academic Resources"
      badgeVariant="neutral"
    />
  );
};
