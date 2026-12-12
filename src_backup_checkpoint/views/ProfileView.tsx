import React from 'react';
import { SECTION_ARCHITECTURES } from '../config/navigation';
import { SectionFoundationView } from '../components/foundation/SectionFoundationView';

export const ProfileView: React.FC = () => {
  const architecture = SECTION_ARCHITECTURES['profile'];

  return (
    <SectionFoundationView
      architecture={architecture}
      badge="Student Workspace"
      badgeVariant="brand"
    />
  );
};
