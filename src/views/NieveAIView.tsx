import React from 'react';
import { SECTION_ARCHITECTURES } from '../config/navigation';
import { SectionFoundationView } from '../components/foundation/SectionFoundationView';

export const NieveAIView: React.FC = () => {
  const architecture = SECTION_ARCHITECTURES['nieve-ai'];

  return (
    <SectionFoundationView
      architecture={architecture}
      badge="AI Shell Preview"
      badgeVariant="info"
    />
  );
};
