import React from 'react';
import {
  LayoutDashboard,
  BookOpen,
  GraduationCap,
  Calculator,
  Library,
  Sparkles,
  Flame,
  Award,
  Database,
  User,
  Settings,
  HelpCircle,
  FlaskConical,
  BookText,
  Globe,
  LucideProps,
} from 'lucide-react';

interface NavIconProps extends LucideProps {
  name: string;
}

export const NavIcon: React.FC<NavIconProps> = ({ name, ...props }) => {
  switch (name) {
    case 'LayoutDashboard':
      return <LayoutDashboard {...props} />;
    case 'BookOpen':
      return <BookOpen {...props} />;
    case 'GraduationCap':
      return <GraduationCap {...props} />;
    case 'Calculator':
      return <Calculator {...props} />;
    case 'FlaskConical':
      return <FlaskConical {...props} />;
    case 'BookText':
      return <BookText {...props} />;
    case 'Globe':
      return <Globe {...props} />;
    case 'Library':
      return <Library {...props} />;
    case 'Sparkles':
      return <Sparkles {...props} />;
    case 'Flame':
      return <Flame {...props} />;
    case 'Award':
      return <Award {...props} />;
    case 'Database':
      return <Database {...props} />;
    case 'User':
      return <User {...props} />;
    case 'Settings':
      return <Settings {...props} />;
    default:
      return <HelpCircle {...props} />;
  }
};
