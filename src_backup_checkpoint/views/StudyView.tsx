import React from 'react';
import { SECTION_ARCHITECTURES } from '../config/navigation';
import { SectionFoundationView } from '../components/foundation/SectionFoundationView';

export const StudyView: React.FC = () => {
  const architecture = SECTION_ARCHITECTURES['study'];

  return <SectionFoundationView architecture={architecture} badge="Academic Core" />;
};
