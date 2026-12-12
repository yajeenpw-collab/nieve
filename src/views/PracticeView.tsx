import React from 'react';
import { SECTION_ARCHITECTURES } from '../config/navigation';
import { SectionFoundationView } from '../components/foundation/SectionFoundationView';

export const PracticeView: React.FC = () => {
  const architecture = SECTION_ARCHITECTURES['practice'];

  return (
    <SectionFoundationView
      architecture={architecture}
      badge="Reinforcement"
      badgeVariant="warning"
    />
  );
};
