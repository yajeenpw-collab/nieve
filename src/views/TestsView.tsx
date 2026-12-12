import React from 'react';
import { SECTION_ARCHITECTURES } from '../config/navigation';
import { SectionFoundationView } from '../components/foundation/SectionFoundationView';

export const TestsView: React.FC = () => {
  const architecture = SECTION_ARCHITECTURES['tests'];

  return (
    <SectionFoundationView
      architecture={architecture}
      badge="Examination Engine"
      badgeVariant="success"
    />
  );
};
