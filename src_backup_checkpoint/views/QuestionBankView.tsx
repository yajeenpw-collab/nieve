import React from 'react';
import { SECTION_ARCHITECTURES } from '../config/navigation';
import { SectionFoundationView } from '../components/foundation/SectionFoundationView';

export const QuestionBankView: React.FC = () => {
  const architecture = SECTION_ARCHITECTURES['question-bank'];

  return (
    <SectionFoundationView
      architecture={architecture}
      badge="Question Bank"
      badgeVariant="neutral"
    />
  );
};
