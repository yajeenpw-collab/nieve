import React from 'react';
import { SECTION_ARCHITECTURES } from '../config/navigation';
import { SectionFoundationView } from '../components/foundation/SectionFoundationView';

export const MathematicsView: React.FC = () => {
  const architecture = SECTION_ARCHITECTURES['mathematics'];

  return (
    <SectionFoundationView
      architecture={architecture}
      badge="Core Subject"
      badgeVariant="brand"
    />
  );
};
